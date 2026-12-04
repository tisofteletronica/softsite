import type { Metadata } from "next";
import { legal } from "../../config/legal";
import { LegalPage } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Política de Privacidade | Soft Eletrônica",
  description:
    "Política de Privacidade da Soft Eletrônica: como tratamos os dados recebidos pelo site, pelo atendimento e pela integração com o YouTube.",
};

export default function PoliticaDePrivacidade() {
  return (
    <LegalPage title="Política de Privacidade">
      <p>Última atualização: {legal.atualizadoEm}</p>

      <h2>1. Quem somos</h2>
      <p>
        A {legal.razaoSocial}, inscrita no CNPJ {legal.cnpj} (“Soft
        Eletrônica”), é a responsável pelo tratamento dos dados descritos nesta
        política (controladora, nos termos da Lei Geral de Proteção de Dados –
        LGPD, Lei 13.709/2018). Para qualquer assunto sobre privacidade, fale
        conosco pelo e-mail {legal.email}.
      </p>

      <h2>2. Quando tratamos dados pessoais</h2>
      <p>
        O nosso site não exige cadastro e não tem área de clientes com dados
        pessoais. Tratamos dados pessoais apenas nas situações abaixo.
      </p>
      <p>
        <strong>a) Formulário de contato do site.</strong> Quando você envia o
        formulário, recebemos as informações que você mesmo preenche: nome,
        e-mail, cidade, país, empresa, telefone, endereço e mensagem. Elas são
        enviadas por e-mail à equipe da Soft Eletrônica.
      </p>
      <p>
        <strong>b) Atendimento pelo WhatsApp.</strong> O botão do site abre uma
        conversa no WhatsApp. O que você escreve fica registrado no seu
        WhatsApp e no da Soft, e o uso do aplicativo segue as regras do próprio
        WhatsApp.
      </p>
      <p>
        <strong>c) Atendimento pelo canal do YouTube.</strong> Detalhado na
        seção 6.
      </p>

      <h2>3. Para que usamos os dados</h2>
      <p>
        Usamos os dados apenas para responder ao seu contato, enviar
        informações e propostas sobre os produtos da Soft e prestar o
        atendimento que você pediu. Não vendemos os dados, não os usamos para
        publicidade de terceiros e não os divulgamos publicamente.
      </p>
      <p>
        As bases legais são o atendimento a pedido do próprio titular, incluindo
        os procedimentos preliminares a um contrato, e o legítimo interesse da
        Soft em responder a quem a procura.
      </p>

      <h2>4. Com quem compartilhamos</h2>
      <p>
        Os dados são acessados por colaboradores autorizados da Soft
        Eletrônica. Para o atendimento, usamos fornecedores que tratam dados em
        nosso nome, como operadores: a Fortics, fornecedora da plataforma de
        atendimento SZ.chat (veja a{" "}
        <a href={legal.politicaFortics} target="_blank" rel="noreferrer">
          política de privacidade da Fortics
        </a>
        ), e a Westcom, prestadora de suporte técnico, que acessa a plataforma e
        a configuração da integração apenas para suporte e manutenção, com
        login e senha. Fora isso, não compartilhamos seus dados com terceiros,
        salvo por obrigação legal.
      </p>

      <h2>5. Armazenamento, prazo e segurança</h2>
      <p>
        Os dados do atendimento ficam armazenados {legal.prazoGuarda}, e depois
        são excluídos. Alguns fornecedores, como a Fortics, podem armazenar
        dados em servidores no exterior, inclusive nos Estados Unidos,
        conforme a política deles. O acesso às nossas plataformas exige
        autenticação com login e senha.
      </p>

      <h2>6. Integração com o YouTube e o Google</h2>
      <p>
        Atendemos os comentários feitos nos vídeos do nosso canal{" "}
        {legal.canalYoutube} por meio da plataforma SZ.chat. Para isso, por uma
        integração autorizada com a API do YouTube, acessamos os comentários
        feitos nos vídeos já publicados do canal, incluindo o nome de exibição
        de quem comentou, e usamos a autorização do Google para conectar o
        canal à plataforma de atendimento.
      </p>
      <p>
        Esses dados são usados apenas para receber e atender, na plataforma, as
        mensagens enviadas ao canal. Não são vendidos, não são usados para
        publicidade e não são divulgados publicamente.
      </p>
      <p>
        O uso e a transferência, para qualquer outro aplicativo, das informações
        recebidas das APIs do Google seguirão a{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noreferrer"
        >
          Política de Dados do Usuário dos Serviços de API do Google
        </a>
        , incluindo os requisitos de Uso Limitado. Para entender como o Google
        trata os seus dados, veja a{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noreferrer"
        >
          Política de Privacidade do Google
        </a>
        . Você pode revogar o acesso concedido em{" "}
        <a
          href="https://myaccount.google.com/permissions"
          target="_blank"
          rel="noreferrer"
        >
          myaccount.google.com/permissions
        </a>
        .
      </p>

      <h2>7. Seus direitos</h2>
      <p>
        Conforme a LGPD, você pode pedir confirmação do tratamento, acesso,
        correção, anonimização, portabilidade ou exclusão dos seus dados, e
        informações sobre com quem eles são compartilhados, pelo e-mail{" "}
        {legal.email}.
      </p>

      <h2>8. Alterações</h2>
      <p>
        Podemos atualizar esta política. A versão em vigor é sempre a publicada
        nesta página, com a data da última atualização no topo.
      </p>
    </LegalPage>
  );
}
