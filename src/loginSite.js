/*Pré-requisitos:
Declare um vetor contendo informações sobre usuários de um site, contendo as propriedades: 
id, nome, email, senha e expirado (boleano, pode ser true ou false). 
Adicione ao menos um dos usuarios como expirado sendo true.

Desafio:
Construa uma função de para realizar login. Quem usar a função deverá receber 
uma mensagem dizendo que o login foi realizado com sucesso caso exista um usuário com email
 e senha iguais aos informados. A função deve dizer que as credenciais expiraram caso
  expirado for true. A função também tem que dizer que as credenciais estão incorretas 
  caso o email não exista ou a senha esteja incorreta para aquele email.

Testes:
Escreva 4 testes: 1) Sucesso, 2) Credencial expirada,
 3) Usuario não encontrado e 4) Senha incorreta para o usuário encontrado.

Exemplo:
fazerLogin('email@existente.com', 'senhaCerta123'); -> 'Login realizado com sucesso'
fazerLogin('credencial@expirada.com', 'senhaCerta123'); -> Renove suas credenciais
*/


const login = [
    {
        id: '1',
        nome: 'Joao da Silva',
        email: 'joaodasilva@gmail.com',
        senha: 'joao.1234',
        expirado: false
    },
    {
        id: '2',
        nome: 'Marcia Pereira',
        email: 'marcia.pereira@gmail.com',
        senha: 'marcia.1234',
        expirado: false
    },
    {
        id: '3',
        nome: 'Luiza da Costa',
        email: 'luiza.costa@gmail.com',
        senha: 'luiza.1234',
        expirado: false
    },
    {
        id: '4',
        nome: 'Maria das Gracas',
        email: 'maria.graca@gmail.com',
        senha: 'maria.1234',
        expirado: true

    }]

export function realizarLogin(emailInformado, senhaInformada) {
    let usuarioEncontrado = null; //Aqui eu crio uma variavel para salvar o email do usuário quando eu conseguir encontrar

  for (let i = 0; i < login.length; i++) {
    if (
      login[i].email === emailInformado){ 
      usuarioEncontrado = login[i] //Aqui eu armazeno na variavel o email do usuario quando encontrado
        break;
   }
  }

  if (usuarioEncontrado === null) { //Aqui eu valido se encontrei ou não
    return "Usuário não encontrado."; 
  }

  if (usuarioEncontrado.senha !== senhaInformada) { //Caso eu encontre o email, aqui valido se a senha esta certa
    return "As credenciais de acesso estão incorretas.";
  }

  if (usuarioEncontrado.expirado === true) { // Se email e senha estao certos, aqui valido se usuario esta expirado
    return "As credenciais de acesso expiraram.";
  }

  return "Login realizado com sucesso!"; // se tudo estiver certo, ele vai realizar o login com sucesso
}