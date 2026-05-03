import { titleRepresentativesMapper } from "@/lib/mapers";
import { cn } from "@/lib/utils";
import * as AccordionDemo from "@radix-ui/react-accordion";
import React from "react";
import { IoChevronDownSharp } from "react-icons/io5";
import { RepresentativeItemProps } from "../contato/_components/Representatives";
import { CardRepresentatives } from "./CardRepresentatives";

interface AccordionProps {
  options: RepresentativeItemProps[];
}

const Accordion = ({ options }: AccordionProps) => {
  // 1. Filtrar representantes vazios e Ordenar alfabeticamente
  const sortedOptions = React.useMemo(() => {
    if (!options) return [];

    return options
      .filter((item) => {
        const title = titleRepresentativesMapper(item.estadosRepresentantes);
        // Só mantém se houver um título válido (não false, não vazio)
        return title && String(title).trim() !== "";
      })
      .sort((a, b) => {
        // Forçamos a conversão para string para habilitar o localeCompare sem erro de tipo
        const titleA = String(titleRepresentativesMapper(a.estadosRepresentantes) || "").toUpperCase();
        const titleB = String(titleRepresentativesMapper(b.estadosRepresentantes) || "").toUpperCase();

        return titleA.localeCompare(titleB);
      });
  }, [options]);

  return (
    <AccordionDemo.Root
      className="w-full rounded-md overflow-hidden"
      type="single"
      defaultValue="item-0"
      collapsible
    >
      {sortedOptions.map((item, index) => (
        <AccordionItem
          key={item.id}
          value={`item-${index}`}
          // Borda apenas no topo de cada item, exceto no primeiro
          className="border-t border-gray first:border-t-0"
        >
          <AccordionTrigger>
            {titleRepresentativesMapper(item.estadosRepresentantes)}
          </AccordionTrigger>
          <AccordionContent>
            <CardRepresentatives
              representante={item.representante}
              contato={item.contato}
              whatsapp={item.whatsapp}
              phone1={item.phone1}
              email={item.email}
            />
          </AccordionContent>
        </AccordionItem>
      ))}
    </AccordionDemo.Root>
  );
};

/* -------------------------------------------------------------------------- */
/* AccordionItem                                */
/* -------------------------------------------------------------------------- */

interface AccordionItemProps {
  children: React.ReactNode;
  className?: string;
  value: string;
  [key: string]: any;
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ children, className, value, ...props }, forwardedRef) => (
    <AccordionDemo.Item
      className={cn("overflow-hidden bg-white", className)}
      {...props}
      ref={forwardedRef}
      value={value}
    >
      {children}
    </AccordionDemo.Item>
  )
);
AccordionItem.displayName = "AccordionItem";

/* -------------------------------------------------------------------------- */
/* AccordionTrigger                              */
/* -------------------------------------------------------------------------- */

interface AccordionTriggerProps {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}

const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ children, className, ...props }, forwardedRef) => (
    <AccordionDemo.Header className="flex">
      <AccordionDemo.Trigger
        className={cn(
          "text-[18px] lg:text-[24px] font-semibold text-gray hover:bg-[#F7F6FB] group flex flex-1 items-center bg-white leading-[20px] lg:leading-[29px] outline-none cursor-pointer uppercase transition-all",
          // Estilos para quando o item estiver aberto
          "data-[state=open]:bg-gray data-[state=open]:text-white data-[state=open]:rounded-tl-[45px]",
          className
        )}
        {...props}
        ref={forwardedRef}
      >
        {/* Lado Esquerdo: Texto e Linha Laranja */}
        <div className="px-5 lg:px-[110px] py-8 lg:py-10 text-left flex-1">
          {children}
          <hr className="h-[3px] w-[40px] bg-orange border-0 mt-[6px]" />
        </div>

        {/* Lado Direito: Ícone */}
        <div className="pr-5 lg:pr-[110px]">
          <IoChevronDownSharp
            size={33}
            className="transition-transform duration-300 group-data-[state=open]:rotate-180"
            aria-hidden
          />
        </div>
      </AccordionDemo.Trigger>
    </AccordionDemo.Header>
  )
);
AccordionTrigger.displayName = "AccordionTrigger";

/* -------------------------------------------------------------------------- */
/* AccordionContent                              */
/* -------------------------------------------------------------------------- */

interface AccordionContentProps {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}

const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ children, className, ...props }, forwardedRef) => (
    <AccordionDemo.Content
      className={cn(
        "data-[state=open]:bg-gray data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp overflow-hidden text-[15px] data-[state=open]:rounded-br-[45px] transition-all",
        className
      )}
      {...props}
      ref={forwardedRef}
    >
      {/* Container interno para o Card */}
      <div className="py-[30px] px-5 lg:px-[110px] bg-gray text-white">
        {children}
      </div>
    </AccordionDemo.Content>
  )
);
AccordionContent.displayName = "AccordionContent";

export default Accordion;
