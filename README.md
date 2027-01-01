# JIOMS Low Fidelity Frontend

This repository contains the JIOMS web frontend and Flutter mobile app.

## Get the complete project

Install [Git](https://git-scm.com/downloads), then open PowerShell or a terminal in the folder where you want the project and run:

```powershell
git clone https://github.com/dodgiemaralaman01-dev/JIOMS-Low-Fidelity-Frontend.git
cd JIOMS-Low-Fidelity-Frontend
```

This clones the full repository, including both `web-app` and `mobile-app`.

To download the latest changes later, open a terminal in the cloned project folder and run:

```powershell
git pull
```

If Git reports local changes, save or commit those changes before pulling.

## Run the web app

Install [Node.js](https://nodejs.org/) (which includes npm), then from the repository root run:

```powershell
cd web-app
npm install
npm run dev
```

Open the local address printed by Vite. To create a production build, run `npm run build` from `web-app`.

## Run the mobile app

Install the [Flutter SDK](https://docs.flutter.dev/get-started/install) and the tooling for your target device or emulator. From the repository root run:

```powershell
cd mobile-app
flutter pub get
flutter run
```

To run the mobile widget tests and static analysis:

```powershell
flutter test
flutter analyze
```

The frontends currently use sample UI data and are not connected to a backend/API.
