# Challenge Project

## Overview
This project is designed to process text and generate visual representations based on the input data. It includes various modules for handling captions, core text processing, grounding tasks, parsing, reasoning, utility functions, and visual processing.

## Project Structure
```
challenge
├── src
│   ├── server.ts
│   └── orchestrator
│       ├── captions.ts
│       ├── coreText.ts
│       ├── grounding.ts
│       ├── parse.ts
│       ├── reasoning.ts
│       ├── util.ts
│       └── visual.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions

1. **Create the Project Directory Structure**
   - Create the directories and files as shown in the project structure above.

2. **Create `package.json`**
   - Use the following content for your `package.json` file:
   ```json
   {
     "name": "challenge",
     "version": "1.0.0",
     "main": "src/server.ts",
     "scripts": {
       "build": "tsc",
       "start": "node dist/server.js"
     },
     "dependencies": {},
     "devDependencies": {
       "typescript": "^4.0.0",
       "ts-node": "^10.0.0"
     }
   }
   ```

3. **Create `tsconfig.json`**
   - Use the following content for your `tsconfig.json` file:
   ```json
   {
     "compilerOptions": {
       "target": "ES6",
       "module": "commonjs",
       "outDir": "dist",
       "rootDir": "src",
       "strict": true,
       "esModuleInterop": true
     },
     "include": ["src/**/*"],
     "exclude": ["node_modules"]
   }
   ```

4. **Install Dependencies**
   - Open your terminal and navigate to the project directory. Run the following command to install the necessary dependencies:
   ```
   npm install
   ```

5. **Build the Project**
   - After installing the dependencies, build the project by running:
   ```
   npm run build
   ```

6. **Start the Server**
   - Finally, start the server with the following command:
   ```
   npm run dev
   ```

