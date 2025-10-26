const express = require("express")
const router = express.Router()

const app = express()
const porta = 3333 

const mulheres = [
    {
        nome: 'Tatiane Vilarinho',
        imagem: 'https://media.licdn.com/dms/image/v2/C4E03AQFpzaK3_sibTg/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1660660773378?e=1762387200&v=beta&t=1GpVWoby98cndGJeiGaUypRe6WkgP3vhwKBS79n9vJI',
        minibio: 'Arquiteta em transição de carreira'
    },
    {
        nome: 'Simara Conceição',
        imagem: 'https://media.licdn.com/dms/image/v2/D4D03AQE8tKpHlgqZfA/profile-displayphoto-shrink_400_400/B4DZdBMOAAHAAk-/0/1749145412799?e=1762387200&v=beta&t=hIJSgXRGfXT9d2v_exBFWOE87BAgH7sPp_d_RbgJmZA',
        minibio: 'Instrutora e Desenvolvedora'
    },
    {
        nome:'Iana Chan',
        imagem: 'https://media.licdn.com/dms/image/v2/D4D03AQH94QQ7TrKasQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1686007268307?e=1762387200&v=beta&t=uGSikAyBcF2iz91eAHph_3Vhwhf2nSWPOKuUsZ1jpjM',
        minibio:'Fundadora da PrograMaria'
    }
]

function mostraMulheres(request, response) {
    response.json(mulheres)
    
}


function mostraPorta() {
    console.log("Servidor criado e rodando na porta " + porta)
}

app.use(router.get('/mulheres', mostraMulheres))
app.listen(porta, mostraPorta)