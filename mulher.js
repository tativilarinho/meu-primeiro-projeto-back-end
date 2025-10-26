const express = require("express")
const router = express.Router ()

const app = express()
const porta = 3333 

function mostraMulher (request, response) {
 response.json ({
    nome: 'Tatiane Vilarinho',
    imagem: 'https://media.licdn.com/dms/image/v2/C4E03AQFpzaK3_sibTg/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1660660773378?e=1762387200&v=beta&t=1GpVWoby98cndGJeiGaUypRe6WkgP3vhwKBS79n9vJI',
    minibio: 'Arquiteta em transição de carreira'
 })
}
function mostraPorta() {
    console.log("Servidor criado e rodando na porta " + porta)
}

app.use(router.get('/mulher', mostraMulher))
app.listen(porta, mostraPorta)