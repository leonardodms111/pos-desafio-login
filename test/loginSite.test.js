import { realizarLogin } from "../src/loginSite.js";
import assert from 'node:assert';

describe ('Validações de acesso utilizando usuario e senha', function() {
    it ('Validar acesso com sucesso com email e senha corretos e dados não expirador', () => {
        const emailInformado = 'luiza.costa@gmail.com';
        const senhaInformada = 'luiza.1234'
        const validaContaExpirada = false

        const resultado = realizarLogin(emailInformado, senhaInformada, validaContaExpirada)
        assert.equal (resultado, "Login realizado com sucesso!")
    
    }),
    it ('Validar tentativa de acesso com conta expirada', function() {
        const emailInformado = 'maria.graca@gmail.com';
        const senhaInformada = 'maria.1234';
        const validaContaExpirada = true;

        const resultado = realizarLogin(emailInformado, senhaInformada, validaContaExpirada)
        assert.equal (resultado, "As credenciais de acesso expiraram.")

    }),
    it ('Validar tentativa de acesso com a senha incorreta', function() {
        const emailInformado = 'luiza.costa@gmail.com';
        const senhaInformada = 'luiza.1235';
        const validaContaExpirada = false;

        const resultado = realizarLogin(emailInformado, senhaInformada, validaContaExpirada)
        assert.equal (resultado, "As credenciais de acesso estão incorretas.")

    }),
    it ('Validar tentativa de acesso com conta inexistente', function() {
        const emailInformado = 'hackerdobem@gmail.com';
        const senhaInformada = 'maria.1234'
        const validaContaExpirada = true

        const resultado = realizarLogin(emailInformado, senhaInformada, validaContaExpirada)
        assert.equal (resultado, "Usuário não encontrado.")

    })
})