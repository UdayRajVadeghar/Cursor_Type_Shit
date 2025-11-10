import dotenv from "dotenv";
import OpenAI from "openai";
import { systemPrompt } from "./prompts/system-prompt.js";
import { checkBlacklistedCommands } from "./tools/check-blacklisted-commands.js";
import { executeCommand } from "./tools/execute-command.js";
dotenv.config();

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const openai = new OpenAI({ apiKey: OPENAI_API_KEY });
const conversationHistory = [];

const init = async () => {
  const userTask =
    "create a simple html application of your choice int the directory named , coding_agent_new and make it look nice using css and also add some functionality using javascript, please make it so that it is good looking , think and do";

  console.log("Task:", userTask);
  console.log("=".repeat(60));

  conversationHistory.push({ role: "system", content: systemPrompt });
  conversationHistory.push({ role: "user", content: `Task: ${userTask}` });

  while (true) {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: conversationHistory,
      temperature: 0.7,
    });

    const content = response.choices[0].message.content;
    conversationHistory.push({ role: "assistant", content });

    const aiResponse = JSON.parse(content);

    console.log("\nThought:", aiResponse.thought);
    console.log("Action:", aiResponse.action);

    if (aiResponse.action === "command") {
      console.log("Command:", aiResponse.command);

      if (checkBlacklistedCommands(aiResponse.command)) {
        console.log("Command is blacklisted");
        conversationHistory.push({
          role: "assistant",
          content: `Command is blacklisted: ${aiResponse.command}`,
        });
        continue;
      }
      const output = executeCommand(aiResponse.command);
      console.log("Output:", output);
      console.log("-".repeat(60));

      conversationHistory.push({
        role: "user",
        content: `Command output: ${output}\n\nWhat's the next step?`,
      });
    } else if (aiResponse.action === "done") {
      console.log("\n" + "=".repeat(60));
      console.log("COMPLETED:", aiResponse.message);
      console.log("=".repeat(60));
      break;
    }
  }
};

init();
