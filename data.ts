export const benchmarks=[
["MMLU","Knowledge","Multiple-choice knowledge across 57 subjects","Original"],
["GPQA Diamond","Reasoning","Hard graduate-level science questions","Diamond"],
["HumanEval","Coding","Writing Python functions that pass tests","Original"],
["SWE-bench","Coding","Resolving real GitHub issues","Verified"],
["AIME","Mathematics","Competition mathematics problems","Year varies; sample"],
["MMMU","Multimodal","College-level questions using images and text","Original"],
["LiveCodeBench","Coding","Recent programming contest problems","Release varies; sample"]].map(([name,category,about,version])=>({name,category,about,version}));
export const capNames=["Text generation","Reasoning","Coding","Mathematics","Image understanding","Image generation","Video understanding","Video generation","Audio understanding","Audio generation","Tool calling","Long context"];
const m=(id:string,name:string,provider:string,family:string,open:boolean,date:string,url:string,caps:string,scores:number[],price:number[],speed:number[],about:string)=>({id,name,provider,family,open,date,url,caps,scores,price,speed,about,
tags:["Large Language Models",...(open?["Open-source Models"]:[]),...(caps[1]=="Y"?["Reasoning Models"]:[]),...(caps[2]=="Y"?["Coding Models"]:[]),...(caps[4]=="Y"?["Multimodal Models"]:[])]});
// All dates, capabilities, scores, prices and speeds are ILLUSTRATIVE. price: input, output, cached ($/1M). speed: first token (s), tokens/s
export const models=[
m("gpt-6-sol","GPT-6 Sol","OpenAI","GPT",false,"2026-07-01","https://openai.com","YYYYYUUUUUYY",[92,85,95,74,93,83,76],[5,30,.5],[.9,75],"General-purpose flagship for reasoning and agentic work."),
m("claude-opus","Claude Opus","Anthropic","Claude",false,"2026-06-01","https://anthropic.com","YYYYYNUNNNYY",[91,86,94,78,90,81,75],[5,25,.5],[1.1,60],"Model suited to coding, writing and long tasks."),
m("gemini","Gemini","Google","Gemini",false,"2026-05-01","https://deepmind.google","YYYYYUYUYUYY",[91,84,92,70,92,86,72],[2,12,.2],[.7,120],"Multimodal model family spanning text, image, audio and video."),
m("deepseek","DeepSeek","DeepSeek","DeepSeek",true,"2026-04-01","https://deepseek.com","YYYYUNUNUNYY",[88,79,90,65,91,70,70],[.3,1.2,.03],[1.3,55],"Open-weight model focused on efficient reasoning."),
m("llama","Llama","Meta","Llama",true,"2026-03-01","https://llama.com","YYYYYNUNUNYY",[86,73,87,55,80,74,58],[.2,.8,.05],[.4,180],"Open-weight family for self-hosting and customisation."),
m("qwen","Qwen","Alibaba","Qwen",true,"2026-04-15","https://qwen.ai","YYYYYUUUUUYY",[88,78,91,64,89,77,68],[.4,1.6,.1],[.6,110],"Open-weight family with strong multilingual and coding focus."),
m("grok","Grok","xAI","Grok",false,"2026-02-01","https://x.ai","YYYYYUUUUUYY",[89,81,89,62,90,75,66],[3,15,.5],[.8,90],"Conversational and reasoning model.")];
export type Model=(typeof models)[number];
export const get=(id?:string)=>models.find(x=>x.id===id);
export const status=(c:string)=>c==="Y"?"Supported":c==="N"?"Not Supported":"Unknown";
export const updates=[["New launch","Sample: a new flagship model is announced"],["Upgrade","Sample: longer context added to a model"],["Pricing","Sample: input token price reduced"],["Benchmark","Sample: new coding results published"],["Deprecation","Sample: older model version scheduled for retirement"]];
