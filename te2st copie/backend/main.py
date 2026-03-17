import json
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path

# Initialisation de l'application FastAPI
app = FastAPI(
    title="DevMastery Backend API",
    description="API pour la plateforme de formation DevMastery",
    version="1.0.0"
)

# Configuration CORS pour autoriser le frontend local (HTML file://) à faire des requêtes
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En production, on restreint aux domaines spécifiques
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Chemin vers notre "base de données" JSON
DATA_FILE = Path(__file__).parent / "data" / "db.json"

# Fonction utilitaire pour lire les données
def load_data():
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception as e:
        print(f"Erreur de lecture de la DB : {e}")
        return {}

@app.get("/")
def root():
    return {"message": "Bienvenue sur l'API de DevMastery. Allez sur /docs pour voir la documentation."}

from pydantic import BaseModel

class LoginRequest(BaseModel):
    email: str
    password: str

@app.post("/api/login")
def login(request: LoginRequest):
    """Vérification simplifiée des identifiants (Étudiants et Admins)"""
    
    # 1. Vérification si c'est l'administrateur
    if request.email == "nianguemame@gmail.com" and request.password == "Mortuto2":
        return {
            "message": "Niang UEMAME",
            "role": "admin",
            "token": "admin_token_secret"
        }
        
    # 2. Vérification d'un profil étudiant classique
    if request.email == "mortuto@exemple.com" and request.password == "password":
        data = load_data()
        username = data.get("user", {}).get("username", "Apprenti")
        return {
            "message": username,
            "role": "student",
            "token": "student_token_secret"
        }
    
    # Simuler une erreur si identifiants incorrects
    raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect.")

@app.get("/api/user")
def get_user_profile():
    """Récupère les informations du profil utilisateur"""
    data = load_data()
    if "user" not in data:
        raise HTTPException(status_code=404, detail="Utilisateur non trouvé")
    return data["user"]

@app.get("/api/stats")
def get_user_stats():
    """Récupère les statistiques d'apprentissage de l'utilisateur"""
    data = load_data()
    if "stats" not in data:
        raise HTTPException(status_code=404, detail="Statistiques non trouvées")
    return data["stats"]

@app.get("/api/modules")
def get_all_modules():
    """Récupère la liste de tous les modules du parcours"""
    data = load_data()
    if "modules" not in data:
        raise HTTPException(status_code=404, detail="Modules non trouvés")
    return data["modules"]

@app.get("/api/modules/{module_id}")
def get_module(module_id: int):
    """Récupère les détails d'un module spécifique"""
    data = load_data()
    modules = data.get("modules", [])
    
    for module in modules:
        if module["id"] == module_id:
            return module
            
    raise HTTPException(status_code=404, detail="Module non trouvé")
