import type { Metadata } from "next";
import { legal } from "../../config/legal";
import { LegalPage } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Termos de Serviço | Soft Eletrônica",
  description:
    "Termos de Serviço da Soft Eletrônica para o atendimento integrado ao canal do YouTube.",
};

export default function TermosDeServico() {
  return (
    <LegalPage title="Termos de Serviço">
      <p>Última atualização: {legal.atualizadoEm}</p>

      <h2>1. Sobre o serviço</h2>
      <p>
        A {legal.razaoSocial} (CNPJ {legal.cnpj}) atende pessoas que entram em
        contato pelo seu canal do YouTube {legal.canalYoutube}. Para isso, os
        comentários do canal são encaminhados à nossa plataforma de
        atendimento, onde nossa equipe os recebe e responde.
      </p>

      <h2>2. Termos de Serviço do YouTube</h2>
      <p>
        Ao interagir com o nosso canal, você continua sujeito aos{" "}
        <a
          href="https://www.youtube.com/t/terms"
          target="_blank"
          rel="noreferrer"
        >
          Termos de Serviço do YouTube
        </a>
        .
      </p>

      <h2>3. Uso adequado</h2>
      <p>
        Não aceitamos mensagens ilegais, ofensivas, enganosas ou que violem
        direitos de terceiros ou as regras do YouTube. Podemos deixar de
        responder a esse tipo de mensagem.
      </p>

      <h2>4. Responsabilidades e limites</h2>
      <p>
        O atendimento é prestado sem garantia de disponibilidade contínua ou de
        prazo de resposta. A integração pode ficar indisponível por motivos
        técnicos ou por mudanças feitas pelo YouTube ou pelo Google.
      </p>

      <h2>5. Privacidade</h2>
      <p>
        O tratamento dos seus dados está descrito na nossa{" "}
        <a href="/politica-de-privacidade">Política de Privacidade</a>.
      </p>

      <h2>6. Alterações, foro e contato</h2>
      <p>
        Podemos alterar estes termos, e a versão em vigor é sempre a publicada
        nesta página. Fica eleito o foro de {legal.foro} para resolver
        questões relacionadas a estes termos. Contato: {legal.email}.
      </p>
    </LegalPage>
  );
}
