import type { Metadata } from "next";
import { legal } from "../../config/legal";
import { LegalPage } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Política de Privacidade | Soft Eletrônica",
  description:
    "Política de Privacidade da Soft Eletrônica: como tratamos os dados obtidos na integração do atendimento com o YouTube.",
};

export default function PoliticaDePrivacidade() {
  return (
    <LegalPage title="Política de Privacidade">
      <p>Última atualização: {legal.atualizadoEm}</p>

      <h2>1. Quem somos</h2>
      <p>
        A {legal.razaoSocial}, inscrita no CNPJ {legal.cnpj} (“Soft
        Eletrônica”), é a responsável pelo canal do YouTube{" "}
        {legal.canalYoutube} e pelos dados tratados na integração desse canal
        com a nossa plataforma de atendimento. Para qualquer assunto sobre
        privacidade, fale conosco pelo e-mail {legal.email}.
      </p>

      <h2>2. Dados que acessamos</h2>
      <p>
        Por meio de uma integração autorizada com a API do YouTube, acessamos
        os comentários feitos nos vídeos já publicados do nosso canal, incluindo
        o nome de exibição de quem comentou. Também usamos a autorização do
        Google para conectar o canal à nossa plataforma de atendimento.
      </p>

      <h2>3. Para que usamos os dados</h2>
      <p>
        Usamos esses dados apenas para receber e atender, em nossa plataforma de
        atendimento, as mensagens enviadas ao nosso canal. Não vendemos esses
        dados, não os usamos para publicidade e não os divulgamos
        publicamente.
      </p>

      <h2>4. Quem tem acesso</h2>
      <p>
        Os dados são acessados somente por colaboradores autorizados da Soft
        Eletrônica. A Fortics, fornecedora da plataforma de atendimento
        SZ.chat, trata os dados como operadora, conforme a{" "}
        <a href={legal.politicaFortics} target="_blank" rel="noreferrer">
          política de privacidade da Fortics
        </a>
        . A Westcom, prestadora de suporte técnico, tem acesso à plataforma e à
        configuração da integração apenas para suporte e manutenção, com login e
        senha. Fora isso, não compartilhamos esses dados com terceiros.
      </p>

      <h2>5. Armazenamento e segurança</h2>
      <p>
        Os dados ficam armazenados na plataforma de atendimento pelo prazo de{" "}
        {legal.prazoGuarda}, e depois são excluídos. O acesso à plataforma
        exige autenticação com login e senha.
      </p>

      <h2>6. Seus direitos</h2>
      <p>
        Conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode
        pedir confirmação do tratamento, acesso, correção ou exclusão dos seus
        dados pelo e-mail {legal.email}.
      </p>

      <h2>7. Serviços do Google</h2>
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

      <h2>8. Alterações</h2>
      <p>
        Podemos atualizar esta política. A versão em vigor é sempre a publicada
        nesta página, com a data da última atualização no topo.
      </p>
    </LegalPage>
  );
}
