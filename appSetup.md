# Local Build & Deploy UI - Setup Prompt

You can use the following prompt to recreate this exact setup from scratch using an AI assistant:

---

**Prompt:**

"I have a Maven project in a folder called `demo`. I want to build a local build and deploy UI dashboard right next to it. 

Please perform the following steps to set it up:

1. **Create the Project:**
   Create a new Next.js application in a directory named `ui-dashboard` using this exact command:
   ```bash
   npx -y create-next-app@latest ui-dashboard --js --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
   ```

2. **Install Additional Dependencies:**
   Once the project is created, navigate into `ui-dashboard` and install the Heroicons library:
   ```bash
   npm install @heroicons/react
   ```

3. **Build the Dashboard UI:**
   Replace the default content of `src/app/page.js` with a beautiful, modern, dark-themed dashboard built with Tailwind CSS. It should have:
   - A top navigation bar with the title 'LocalBuild Dashboard' and a settings icon.
   - A header section with a title 'Build & Deploy', a 'View Logs' button, and a prominent 'Run All Steps' button.
   - Three status cards displaying 'Status' (Ready), 'Last Build' time, and 'Success Rate'.
   - A 'Pipeline Steps' section listing 3 mock steps (e.g., 'Clean Project: mvn clean', 'Build & Test: mvn install', 'Deploy: docker compose up') with hover-to-run buttons.
   - A 'Terminal Output' section at the bottom styled to look like a real glowing terminal window, waiting for commands.
   
   Ensure the UI looks premium with nice padding, rounded borders, and subtle glow effects using Tailwind classes like `shadow-[0_0_15px_rgba(79,70,229,0.5)]`.

4. **Run the App:**
   Finally, run the Next.js development server on port 3000 using `npm run dev` so I can view the dashboard."
