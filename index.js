const fs = require("fs");

const {Command} = require("commander");
const program = new Command();


program
  .name('A Command Line Todo Application')
  .description('A Todo CLI allowing users to add, delete, and mark tasks as completed.')
  .version('0.8.0');



// To add Todo  
program.command('add')
  .description('Command to add Todo in the Todo List')
  .argument('<todoName>', 'Name of the Todo to be added')
  .action((todoName) => {
    let content;
    try{
        content = fs.readFileSync("./todos.json","utf-8");
    }
    catch{
        console.log("The file doesn't exists, Creating a new file for Todos");
        content = "[]"
        fs.writeFile("todos.json",content,"utf-8",(err)=>{
            if(err){
                console.log("Error while creating a new file");
            }
        })
    }
    finally{
        let data = JSON.parse(content);
        const lastId = (data.length == 0) ? 0 : data[(data.length)-1]["id"];
        const newTodo = {"id":lastId+1, "Task":`${todoName}`,"status":false};
        data.push(newTodo);
        data = JSON.stringify(data,null,2);
        
        fs.writeFile("./todos.json",data,"utf-8",(err)=>{
            if(err){
                console.log("Error while adding the Todo");
                return;
            }
            console.log("Successfully Added the Todo");
        })
    }
  });
  
program.parse();
