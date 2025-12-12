# UTY - Plateforme E-commerce Mobile 🛍️

Application mobile e-commerce multi-rôles (Client, Vendeur, Livreur) développée avec [Expo](https://expo.dev) et React Native.

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Configuration de l'environnement

   Créez un fichier `.env` à la racine du projet en copiant `env.example`:

   ```bash
   cp env.example .env
   ```

   Puis modifiez les variables d'environnement selon votre configuration:

   ```env
   # Pour le développement local
   EXPO_PUBLIC_API_URL=http://localhost:3000/api
   EXPO_PUBLIC_SOCKET_URL=ws://localhost:3000

   # Pour la production
   # EXPO_PUBLIC_API_URL=https://api.votre-domaine.com
   # EXPO_PUBLIC_SOCKET_URL=wss://ws.votre-domaine.com
   ```

3. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Architecture

L'application est organisée en trois parcours utilisateurs distincts avec des tabs dédiés:

### 📱 Client (client-tabs)
- Accueil avec catégories et produits
- Recherche et filtres
- Panier et checkout
- Suivi des commandes
- Gestion du compte

### 🏪 Vendeur (vendor-tabs)
- Dashboard avec statistiques
- Gestion des produits
- Création d'annonces (manuel, IA texte, IA audio)
- Gestion des commandes
- Paramètres boutique

### 🚚 Livreur (courier-tabs)
- Dashboard avec disponibilité
- Liste des missions
- Navigation GPS
- Suivi des gains
- Profil et véhicule

## Stack Technique

- **Frontend**: React Native + Expo Router
- **State Management**: Redux Toolkit + RTK Query
- **Styling**: StyleSheet natif (pas de TailwindCSS/NativeWind)
- **API**: REST avec authentification JWT + refresh tokens
- **Temps réel**: Socket.IO pour mises à jour live
- **Stockage sécurisé**: Expo SecureStore pour les tokens

## Structure du Projet

```
app/
├── (client-tabs)/     # Interface client
├── (vendor-tabs)/     # Interface vendeur
├── (courier-tabs)/    # Interface livreur
├── auth/             # Authentification
├── welcome.tsx       # Page d'accueil
└── _layout.tsx       # Root layout

components/ui/         # Composants réutilisables
constants/            # Thème et constantes
state/                # Redux store et API
└── services/         # API et Socket.IO
```

## Variables d'Environnement

Les variables d'environnement principales à configurer:

- `EXPO_PUBLIC_API_URL`: URL de votre API backend
- `EXPO_PUBLIC_SOCKET_URL`: URL WebSocket pour les notifications temps réel
- `EXPO_PUBLIC_EAS_PROJECT_ID`: ID du projet EAS (pour les builds)

Toutes les variables sont définies dans `env.example`.

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
