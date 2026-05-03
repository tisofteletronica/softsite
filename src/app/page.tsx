import { revalidatePath } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import imgCircuito from "../../public/circuito.png";
import imgDrive from "../../public/img-drive.png";
import imgEstrutura from "../../public/img-estrutura.png";

import {
  getHomeIsosCachedData,
  getHomeSectorsCachedData,
} from "./_actions/getActionHome";
import { Container } from "./_components/Container";
import { Button } from "./_components/Home/Button";
import { ItemCategoryMobile } from "./_components/Home/ItemCategoryMobile";
import { Icon } from "./_components/Icon";
import { Search } from "./_components/Search";
import { Title } from "./_components/Title";

export default async function Home() {
  const homeSectorsData = getHomeSectorsCachedData();
  const homeIsosData = getHomeIsosCachedData();

  const [sectors, isos] = await Promise.all([homeSectorsData, homeIsosData]);

  revalidatePath("/");

  return (
    <main>
      <Container type="div" className="mt-6">
        <Search />
      </Container>

      <div className="bg-bgCategory w-full min-h-[356px] bg-center mt-7 hidden lg:block">
        <Container type="div" className="flex">
          <Link
            href="/automotivo"
            className="w-[292px] block min-h-[356px] ml-[-93px] skew-x-[332deg]"
          ></Link>
          <Link
            href="/montagem"
            className="w-[292px] block min-h-[356px] ml-[18px] skew-x-[332deg]"
          ></Link>
          <Link
            href="/leds"
            className="w-[292px] block min-h-[356px] ml-[18px] skew-x-[332deg]"
          ></Link>
          <Link
            href="/conectividade"
            className="w-[292px] block min-h-[356px] ml-[18px] skew-x-[332deg]"
          ></Link>
        </Container>
      </div>

      <Container type="div" className="mt-6 space-y-2 lg:hidden">
        <ItemCategoryMobile text="AUTOMOTIVO" link="/automotivo" />
        <ItemCategoryMobile text="MONTAGEM" link="/montagem" />
        <ItemCategoryMobile text="LEDS" link="/leds" />
        <ItemCategoryMobile text="CONECTIVIDADE" link="/conectividade" />
      </Container>

      <div className="bg-home-gradiente-about mt-12">
        <Container type="article">
          <div className="bg-lightGray lg:skew-x-[332deg] lg:h-[348px] lg:mr-[80px]">
            <div className="flex flex-wrap lg:flex-nowrap lg:skew-x-[-332deg] py-9 lg:pl-[21px]">
              <div className="w-full max-w-[582px] lg:flex-[0_0_582px]">
                <Title type="h2">
                  HÁ MAIS DE 23 ANOS ATUANDO EM TECNOLOGIA E AUTOMAÇÃO VEICULAR.
                </Title>

                <Button link="/sobre-nos" className="mt-9">
                  SAIBA MAIS SOBRE NÓS!
                </Button>
              </div>

              <div className="hidden lg:block">
                <Image
                  src={imgDrive}
                  alt="23 anos atuando em tecnologia e automação veicular"
                  className="img-about"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container type="article" className="mt-[60px] lg:mt-[130px]">
        <div className="lg:flex justify-between">
          <Title type="h2" className="mb-9">
            SETORES QUE ATENDEMOS
          </Title>

          {/* <Icon label="Distribuidores de Acessórios Automotivos">
            <Entrega />
          </Icon> */}
        </div>

        <div className="grid lg:grid-cols-3 justify-between gap-9">
          {sectors.content.map((sector) => {
            const urlApi = sector.img_url.replace("http://", "");
            const url = `http://${urlApi}`;

            return (
              <div className="relative" key={sector.id}>
                <Icon label={sector.descricao}>
                  <Image
                    src={url}
                    alt={sector.descricao}
                    fill
                    className="lg:!w-auto !h-auto !static lg:max-h-[64px] max-w-[60px] lg:max-w-[76px]"
                  />
                </Icon>
              </div>
            );
          })}
        </div>
      </Container>

      <div className="bg-lighterGray mt-[60px] lg:mt-[350px]">
        <div className="relative lg:top-[-253px] bg-home-gradiente-structure">
          <Container type="article" className="!pr-0 lg:!pr-[83px]">
            <div className="bg-gray lg:rounded-tr-[120px] py-[58px] flex lg:max-h-[415px] mb-[60px] lg:mb-0">
              <div className="lg:flex-[0_0_690px]">
                <Title
                  type="h2"
                  className="text-white"
                  classNameLine="bg-white"
                >
                  PROJETOS ELETRÔNICOS PERSONALIZADOS E MONTAGEM EM UNIDADE
                  FABRIL PRÓPRIA.
                </Title>

                <Button link="/montagem#estrutura" className="mt-[65px]">
                  CONHEÇA NOSSA ESTRUTURA!
                </Button>
              </div>

              <div className="hidden lg:block">
                <Image
                  src={imgEstrutura}
                  alt="Conheça Nossa Estrutura"
                  className="relative right-[-47px] bottom-[-130px] max-content"
                />
              </div>
            </div>
          </Container>
        </div>

        <Container type="article">
          <Title type="h2" classNameLine="bg-gray">
            RESPONSABILIDADE TÉCNICA E ALTA QUALIDADE A CADA PROJETO.
          </Title>

          {/* Forçando a cor via STYLE inline para vencer qualquer CSS global */}
          <p
            style={{ color: "#374151", fontWeight: "500" }}
            className="text-xl lg:text-2xl mt-10 mb-8 text-left"
          >
            Nossa excelência é comprovada por certificações internacionais:
          </p>

          <div className="flex flex-wrap gap-x-16 gap-y-12 pb-[100px]">
            {isos.content
              .filter((iso) => iso.active === true)
              .map((iso) => {
                const urlApi = (iso.imgUrl || "")
                  .replace("http://", "")
                  .replace("https://", "");
                const urlFinal = `https://${urlApi}`;

                return (
                  <div key={iso.id} className="flex items-center gap-8">
                    {/* Layout robusto e grande */}
                    <div className="h-[80px] min-w-[250px] bg-orange shadow-[2px_6px_12px_#0000006E] border-[5px] border-white rounded-tl-[15px] rounded-br-[15px] inline-flex items-center justify-center px-10">
                      <span className="text-white text-2xl lg:text-[34px] font-bold uppercase whitespace-nowrap">
                        {iso.name}
                      </span>
                    </div>

                    {/* Selo proporcional ao tamanho novo */}
                    <div className="relative w-[110px] h-[110px] lg:w-[130px] lg:h-[130px] flex-shrink-0">
                      <Image
                        src={urlFinal}
                        alt={`Selo ${iso.name}`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </Container>
      </div>

      <Container
        type="article"
        className="bg-orange rounded-tl-[30px] rounded-br-[30px] pt-[59px] pb-[49px] lg:!pl-[90px] mt-[50px] lg:mt-[147px] mb-[50px] lg:mb-[180px] relative"
      >
        <p className="bg-white shadow-[1px_4px_8px_#0000006E] text-[23px] lg:text-[29px] font-semibold leading-7 lg:leading-[40px] px-5 py-3 rounded-tl-[15px] rounded-br-[15px] inline-block text-orange mb-10 text-center lg:text-left">
          CONVERSE COM UM DOS NOSSOS CONSULTORES
        </p>

        <Title type="h2" className="text-white" classNameLine="bg-white">
          TEMOS AS MELHORES SOLUÇÕES
          <br /> PARA O SEU PROJETO.
        </Title>

        <Image
          src={imgCircuito}
          alt="Temos as Melhores Soluções para o seu Projeto"
          className="hidden absolute right-[-27px] bottom-[-100px] lg:block"
        />
      </Container>
    </main>
  );
}
