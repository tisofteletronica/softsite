import type { Metadata } from "next";
import { legal } from "../../config/legal";
import { LegalPage } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Termos de Serviço | Soft Eletrônica",
  description:
    "Termos de Serviço da Soft Eletrônica para o uso do site e do atendimento, inclusive pelo canal do YouTube.",
};

export default function TermosDeServico() {
  return (
    <LegalPage title="Termos de Serviço">
      <p>Última atualização: {legal.atualizadoEm}</p>

      <h2>1. Sobre estes termos</h2>
      <p>
        Estes termos valem para o uso do site da {legal.razaoSocial} (CNPJ{" "}
        {legal.cnpj}), chamada aqui de “Soft Eletrônica”, e dos canais de
        atendimento que ela mantém, como o formulário de contato, o WhatsApp e o
        canal do YouTube {legal.canalYoutube}. Ao usar o site ou esses canais,
        você concorda com estes termos.
      </p>

      <h2>2. Uso do site</h2>
      <p>
        O site apresenta a empresa, seus produtos e formas de contato. Textos,
        imagens, marcas e demais conteúdos são da Soft Eletrônica ou usados com
        autorização, e não podem ser copiados ou reutilizados sem permissão. As
        informações do site têm caráter informativo e podem ser alteradas sem
        aviso prévio.
      </p>

      <h2>3. Atendimento</h2>
      <p>
        Você pode falar com a Soft Eletrônica pelo formulário de contato, pelo
        WhatsApp e pelo canal do YouTube. Ao fazer isso, você se compromete a
        informar dados verdadeiros e a não enviar conteúdo ilegal, ofensivo,
        enganoso ou que viole direitos de terceiros. Podemos deixar de
        responder a esse tipo de mensagem.
      </p>

      <h2>4. Atendimento pelo canal do YouTube</h2>
      <p>
        Os comentários feitos nos vídeos do nosso canal são encaminhados à
        nossa plataforma de atendimento, onde a nossa equipe os recebe e
        responde. Ao comentar, você continua sujeito aos{" "}
        <a
          href="https://www.youtube.com/t/terms"
          target="_blank"
          rel="noreferrer"
        >
          Termos de Serviço do YouTube
        </a>
        . O tratamento dos seus dados nesse atendimento está descrito na nossa{" "}
        <a href="/politica-de-privacidade">Política de Privacidade</a>.
      </p>

      <h2>5. Links e serviços de terceiros</h2>
      <p>
        O site e o atendimento podem usar ou apontar para serviços de terceiros,
        como WhatsApp, YouTube e Google. Esses serviços têm termos e políticas
        próprios, e a Soft Eletrônica não se responsabiliza por eles.
      </p>

      <h2>6. Responsabilidades e limites</h2>
      <p>
        O site e o atendimento são oferecidos sem garantia de disponibilidade
        contínua ou de prazo de resposta. Podem ficar indisponíveis por motivos
        técnicos ou por mudanças feitas pelos serviços de terceiros que usamos.
      </p>

      <h2>7. Privacidade</h2>
      <p>
        O tratamento dos seus dados pessoais está descrito na nossa{" "}
        <a href="/politica-de-privacidade">Política de Privacidade</a>.
      </p>

      <h2>8. Alterações, foro e contato</h2>
      <p>
        Podemos alterar estes termos, e a versão em vigor é sempre a publicada
        nesta página, com a data da última atualização no topo. Fica eleito o
        foro de {legal.foro} para resolver questões relacionadas a estes termos.
        Contato: {legal.email}.
      </p>
    </LegalPage>
  );
}
