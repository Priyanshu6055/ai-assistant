import sys
import webbrowser
import os
import json
import time

def perform_action(action_type, payload):
    try:
        if action_type == "OPEN_URL":
            url = payload.get("url")
            if url:
                webbrowser.open(url)
                return {"status": "success", "message": f"Opened {url}"}
        
        elif action_type == "SEARCH_YOUTUBE":
            query = payload.get("query")
            if query:
                url = f"https://www.youtube.com/results?search_query={query}"
                webbrowser.open(url)
                return {"status": "success", "message": f"Searching YouTube for {query}"}
        
        elif action_type == "OPEN_APP":
            app_name = payload.get("app", "").lower()
            if os.name == 'nt': # Windows
                if "chrome" in app_name:
                    os.system("start chrome")
                elif "notepad" in app_name:
                    os.system("start notepad")
                elif "visual studio code" in app_name or "vscode" in app_name:
                    os.system("code")
                elif "gmail" in app_name:
                    webbrowser.open("https://mail.google.com")
                else:
                    os.system(f"start {app_name}")
                return {"status": "success", "message": f"Opened {app_name}"}

        elif action_type == "CREATE_NOTE":
            try:
                import pyautogui
                title = payload.get("title", "")
                content = payload.get("content", "")
                
                os.system("start notepad")
                time.sleep(1.5) # Wait for Notepad to open
                
                if title:
                    pyautogui.write(title + "\n\n", interval=0.05)
                if content:
                    pyautogui.write(content, interval=0.05)
                
                return {"status": "success", "message": "Created note in Notepad"}
            except ImportError:
                 return {"status": "error", "message": "pyautogui not installed"}

        elif action_type == "TYPE_TEXT":
            try:
                import pyautogui
                text = payload.get("text", "")
                pyautogui.write(text, interval=0.05)
                return {"status": "success", "message": "Typed text"}
            except ImportError:
                 return {"status": "error", "message": "pyautogui not installed"}

        elif action_type == "COMPOSE_EMAIL":
            to = payload.get("to", "")
            subject = payload.get("subject", "")
            body = payload.get("body", "")
            # Use mailto for system default
            webbrowser.open(f"mailto:{to}?subject={subject}&body={body}")
            return {"status": "success", "message": "Opened email composer"}
            
        elif action_type == "SEND_MESSAGE":
            # Generic message sender - simplistic implementation
            # Could be expanded to specific apps if needed
             try:
                import pyautogui
                msg = payload.get("message", "")
                pyautogui.write(msg, interval=0.05)
                pyautogui.press('enter')
                return {"status": "success", "message": "Sent message (typed + enter)"}
             except ImportError:
                 return {"status": "error", "message": "pyautogui not installed"}

        elif action_type == "RUN_COMMAND":
            command = payload.get("command", "")
            if os.name == 'nt':
                # Map common natural language requests to powershell if needed
                if "volume" in command.lower():
                    # Attempt to use powershell for volume (requires AudioDeviceCmdlets or similar, 
                    # but we can try a generic one or just run the raw command if provided)
                    os.system(f"powershell -Command \"{command}\"")
                else:
                    os.system(command)
                return {"status": "success", "message": f"Executed: {command}"}

        return {"status": "error", "message": "Unknown action type"}
    except Exception as e:
        return {"status": "error", "message": str(e)}

if __name__ == "__main__":
    if len(sys.argv) > 1:
        try:
            data = json.loads(sys.argv[1])
            result = perform_action(data.get("action"), data.get("payload", {}))
            print(json.dumps(result))
        except Exception as e:
            print(json.dumps({"status": "error", "message": "Failed to parse input"}))
