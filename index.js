const fs = require("fs");

const {Command} = require("commander");
const program = new Command();


program
  .name('A Command-Line Todo Application')
  .description('A Todo CLI allowing users to add, delete, view and mark tasks as completed.')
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
        fs.writeFileSync("todos.json",content,"utf-8")
    }
    finally{
        let data = JSON.parse(content);
        const ids = data.map((ele)=>{
            return ele.id;
        });
        const lastId = ids.length == 0 ? 0 : parseInt(Math.max(...ids));
        const newTodo = {"id":lastId+1, "Task":`${todoName}`,"status":false};
        data.push(newTodo);
        data = JSON.stringify(data,null,2);
        
        fs.writeFile("./todos.json",data,"utf-8",(err)=>{
            if(err){
                console.log("Error while Adding the Todo");
                return;
            }
            console.log("Successfully Added the Todo");
        })
    }
  });
  





// To delete Todo
program.command("delete")
    .description("Command to delete Todo from the Todo List")
    .argument("<id>",'ID of the Todo to be deleted')
    .action((id)=>{
        try{
            const content = fs.readFileSync("./todos.json","utf-8");
            let data = JSON.parse(content);
            let flag = false;
            for(let idx=0; idx<data.length; idx++){
                if(data[idx]["id"] == id){
                    console.log(`The todo ${data[idx]["Task"]} is deleted from the List.`)
                    data.splice(idx,1);
                    flag = true;
                    break;
                }
            }
            if(!flag){
                console.log("No Todo with the provided ID exists in the List.")
                return;
            }
            data = JSON.stringify(data,null,2);
            fs.writeFile("./todos.json",data,"utf-8",(err)=>{
                if(err){
                    console.log("Some Error");
                }
            })
        }
        catch{
            console.log("There's no such file or the file is empty.")
        }
    })







// To mark Todo completed
program.command("completed")
    .description('Command to mark a Todo as completed.')
    .argument('<id>','ID of the Todo to be marked as done.')
    .action((id)=>{
        try{
            const content = fs.readFileSync("./todos.json","utf-8");
            let data = JSON.parse(content);
            let idx;
            for(idx=0; idx<data.length; idx++){
                if(data[idx]["id"] == id){
                    console.log(`The todo ${data[idx]["Task"]} is marked as completed.`)
                    data[idx]["status"] = true;
                    break;
                }
            }
            if(idx == data.length){
                console.log("No Todo with the provided ID exists in the List.")
                return;
            }
            data = JSON.stringify(data,null,2);
            fs.writeFile("./todos.json",data,"utf-8",(err)=>{
                if(err){
                    console.log("Some Error");
                }
            })
        }
        catch{
            console.log("There's no such file or the file is empty.")
        }
    })




// To view all Todos
program.command("view")
    .description('Command to view Todo List')
    .action(()=>{
        try{
            const content = fs.readFileSync("./todos.json","utf-8");
            console.log("Here is the Todo List -> \n\n" + content);
        }
        catch{
            console.log("There's no such file or the file is empty.")
        }
        
    })    


program.parse();
