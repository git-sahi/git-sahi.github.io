# Sahista's Portfolio

This is a React + TypeScript project built with Vite. It needs Vite to run because the browser cannot load the `.tsx` source files directly. VS Code's **Go Live** button is for plain HTML/CSS/JavaScript projects, so use the Vite steps below instead.

## Run the portfolio

1. Open the `Portfolio` folder in VS Code.
2. Open **Terminal → New Terminal**. Check that the terminal is in the `Portfolio` folder.
3. The first time only, install the project packages:

   ```powershell
   npm.cmd install
   ```

4. Start the local website:

   ```powershell
   npm.cmd run dev
   ```

5. Open the `http://localhost:5173/` address Vite prints in the terminal.
6. Keep the terminal running while you view the site. Press **Ctrl+C** in that terminal when you want to stop it.

On a Command Prompt terminal, `npm` can be used in place of `npm.cmd`.

## Edit portfolio content

Change the name, introduction, résumé path, and profile URLs in `src/data/siteContent.ts`. Place the downloadable résumé at `public/resume.pdf`.

## Deploy with GitHub Pages

The included GitHub Actions workflow builds and publishes the site whenever you push to the `main` branch.

1. On GitHub, create a **public** repository named `git-sahi.github.io`. Leave **Add a README file**, **Add .gitignore**, and **Choose a license** unchecked so the new repository is empty.
2. In that repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. In VS Code, open a terminal in this `Portfolio` folder and run these commands:

   ```powershell
   git init
   git branch -M main
   git add .
   git commit -m "Deploy portfolio to GitHub Pages"
   git remote add origin https://github.com/git-sahi/git-sahi.github.io.git
   git push -u origin main
   ```

4. On GitHub, open the repository's **Actions** tab and wait for **Deploy portfolio to GitHub Pages** to finish. The site will be available at `https://git-sahi.github.io/`.

If you already have a repository named `git-sahi.github.io`, use that repository instead of creating another one. The Vite configuration also supports publishing from a repository with a different name.

