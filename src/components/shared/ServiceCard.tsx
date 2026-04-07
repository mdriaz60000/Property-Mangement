import { LucideIcon } from "lucide-react";
import {
  Card,
  CardContent,  
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
    Button,
} from "@/components/ui/button";


interface ServiceCardProps {
  service: {
    name: string;
    description: string;
  };
  Icon: LucideIcon;
}

const ServiceCard = ({ service, Icon }: ServiceCardProps) => {
  return (
    <Card
      className="group  p-4 rounded-2xl border bg-background 
    "
    >
      <CardHeader className="py-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl
           mb-4
          "
        >
          <Icon className="h-6 w-6 md:w-12 md:h-12" />
        </div>

        <CardTitle className=" w-62  text-2xl font-bold ">
          {service.name}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-sm pr-4 ">
          {service.description}
        </p>
      </CardContent>
      <div className="px-2">
 <Button className=" rounded-2xl text-primary border-primary px-4 py-2 " variant={"outline"}>Learn More</Button>
      </div>

       
   
    </Card>
  );
};

export default ServiceCard;