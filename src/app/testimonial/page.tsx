import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const page = () => {
    const faq = [
        {
            que: "Is it accessible?",
            ans: "Yes. It adheres to the WAI-ARIA design pattern for full accessibility compliance.",
        },
        {
            que: "Can I use it in my project?",
            ans: "Absolutely! You can integrate it seamlessly with your existing React or Next.js project.",
        },
        {
            que: "Is it mobile responsive?",
            ans: "Yes, the component is fully responsive and works smoothly across all device sizes.",
        },
        {
            que: "Does it support dark mode?",
            ans: "Yes. It automatically adapts to your website’s dark or light theme settings.",
        },
        {
            que: "Can I customize the icons?",
            ans: "Of course. You can use any icon library like Lucide, Tabler, or Heroicons for your triggers.",
        },
        {
            que: "Is it SEO-friendly?",
            ans: "Yes. All FAQ items use semantic HTML structure for better indexing and search optimization.",
        },
        {
            que: "Does it work with Tailwind CSS?",
            ans: "Yes, it’s styled using Tailwind utilities, making it easy to modify and match your design system.",
        },
        {
            que: "Is it compatible with shadcn/ui?",
            ans: "Yes. This FAQ structure follows the shadcn/ui Accordion component pattern perfectly.",
        },
        {
            que: "Can I animate the expand and collapse?",
            ans: "Yes, you can add smooth transitions or AOS animations for an elegant user experience.",
        },
        {
            que: "Is it open source?",
            ans: "Yes, the components and structure are open source — feel free to adapt and extend them.",
        },
    ];

    return (
        <div className="flex flex-col justify-center items-center">
            <Accordion type="single" collapsible>
                {
                    faq.map((item, idx) => (
                        <AccordionItem key={idx}  value= {`item-${idx}`}>
                            <AccordionTrigger>{item.que} </AccordionTrigger>
                            <AccordionContent>{item.ans} </AccordionContent>
                        </AccordionItem>
                    ))
                }
            </Accordion>
        </div>
    )
}

export default page