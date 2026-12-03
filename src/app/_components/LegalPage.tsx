import { Breadcrumb } from "./Breadcrumb";
import { Container } from "./Container";

type Props = {
  title: string;
  children: React.ReactNode;
};

export function LegalPage({ title, children }: Props) {
  return (
    <main>
      <Container type="div" className="mt-9 mb-[75px]">
        <Breadcrumb>
          <li>Soft Eletrônica</li>
          <li>{">"}</li>
          <li>{title}</li>
        </Breadcrumb>
      </Container>

      <Container type="div" className="mb-[115px]">
        <div className="mb-[50px]">
          <h1 className="text-[34px] lg:text-[43px] font-extrabold text-gray tracking-[1px] leading-[44px] lg:leading-[60px] uppercase">
            {title}
          </h1>
          <hr className="border-0 w-[69px] h-[5px] bg-orange mt-2" />
        </div>

        <div className="text-[16px] lg:text-[18px] text-gray font-medium leading-[26px] lg:leading-[30px] max-w-[900px] space-y-4 [&_h2]:text-[22px] [&_h2]:font-bold [&_h2]:text-orange [&_h2]:mt-8 [&_a]:underline [&_a]:text-orange">
          {children}
        </div>
      </Container>
    </main>
  );
}
