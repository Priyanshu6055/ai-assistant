import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverDir = path.resolve(__dirname, "../../");

export async function executeSystemAction({ action, payload }) {
    console.log(`[SystemAction] Executing: ${action}`, payload);
    return new Promise((resolve, reject) => {
        const pythonScript = path.join(serverDir, "automation.py");
        const inputData = JSON.stringify({ action, payload });

        const pythonProcess = spawn("python", [pythonScript, inputData]);

        let output = "";
        let error = "";

        pythonProcess.stdout.on("data", (data) => {
            output += data.toString();
        });

        pythonProcess.stderr.on("data", (data) => {
            error += data.toString();
            console.error(`[Python stderr]: ${data}`);
        });

        pythonProcess.on("close", (code) => {
            if (code !== 0) {
                console.error(`[SystemAction] Failed with code ${code}. Error: ${error}`);
                return reject({ error, code });
            }
            try {
                const result = JSON.parse(output);
                console.log(`[SystemAction] Success:`, result);
                resolve(result);
            } catch (e) {
                console.error(`[SystemAction] Parse Error:`, output);
                reject({ error: "Failed to parse Python output", output });
            }
        });
    });
}
