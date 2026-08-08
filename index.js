 const crypto = require("crypto")
 const EventEmitter = require("events")
 
 const eventos = new EventEmitter()
 
 console.log("\n\n\t\t=================SIMULAÇÃO DE UMA TELA DE LOGIN================\n\n")
 
 const hash = crypto.createHash("sha256");
  hash.update("Domingos")
  console.log(hash.digest("hex"))

   console.log("\n\nUsando randomBytes() para gerar salts");
   const hashes = crypto.createHash("sha256")
   const bytes = crypto.randomBytes(6).toString("hex");
   const senha = "Segredo123"
   hashes.update(`${bytes}${senha}`)
   const password = hashes.digest("hex");
   console.log("Salt: ",bytes)
   console.log("Senha: ",senha)
   console.log("Palavra-passe: ",password)

   const user = "Domingos Miala"
    const hashe = crypto.createHash("sha256")
   const senha2 = "Segredo123"
     hashe.update(`${bytes}${senha2}`)
  const password2=hashe.digest("hex")

  eventos.on(("Login"),(nome)=>{
  console.log("Utilizador: ",nome)
  console.log("Sessão iniciada com sucesso!")
 })

 eventos.on("LoginFalha",(nome)=>{
    console.log("Utilizador: ",nome)
    console.log("Palavra-passe incorreta!");
 })
  

console.log("Palavra-passe introduzida: ",password2)
 if(password===password2){
    eventos.emit("Login",user)
 }else{
    eventos.emit("LoginFalha",user)
 }

 //random.UUID
 console.log("\n\nGerador de IDs com random.UUID\n");
 const id = crypto.randomUUID()
 console.log("ID: "+id)
 console.log("Utilizador: "+user)

 //randomInt
 console.log("\n\nGerador de numeros aleatorios\n");
 const numeros = crypto.randomInt(100)
 console.log(numeros)

 setTimeout(()=>{
 console.clear()
 },1000)
