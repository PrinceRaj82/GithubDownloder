
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Download, FileIcon, FolderIcon, Github, Code } from 'lucide-react';
import { useTranslation } from '@/i18n';


export function FAQ() {
  const t = useTranslation();
  const faqItems = [
    {
      id: 'faq-1',
      question: t.faq[0].question,
      answer: t.faq[0].answer,
      icon: <Github className="h-5 w-5 text-accent" />
    },
    {
      id: 'faq-2',
      question: t.faq[1].question,
      answer: t.faq[1].answer,
      icon: <FolderIcon className="h-5 w-5 text-accent" />
    },
    {
      id: 'faq-3',
      question: t.faq[2].question,
      answer: t.faq[2].answer,
      icon: <FileIcon className="h-5 w-5 text-accent" />
    },
    {
      id: 'faq-4',
      question: t.faq[3].question,
      answer: t.faq[3].answer,
      icon: <Download className="h-5 w-5 text-accent" />
    },
    {
      id: 'faq-5',
      question: t.faq[4].question,
      answer: t.faq[4].answer,
      icon: <Code className="h-5 w-5 text-accent" />
    },
    {
      id: 'faq-6',
      question: t.faq[5].question,
      answer: t.faq[5].answer,
      icon: <Github className="h-5 w-5 text-accent" />
    }
  ];

  return (
    <Accordion type="single" collapsible className="w-full">
      {faqItems.map((item) => (
        <AccordionItem key={item.id} value={item.id} className="border border-border/30 rounded-lg mb-3 px-4 bg-card/50 hover:bg-card transition-colors">
          <AccordionTrigger className="flex items-center py-4 text-left">
            <div className="flex items-center gap-3">
              {item.icon}
              <span className="font-medium">{item.question}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground pl-8">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
