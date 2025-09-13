import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { customLoader } from "@/utils/customLoader";
import Image from "next/image";
import Link from "next/link";

const EquipmentCard = ({ navigateTo = "", data }) => {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="flex-grow text-center">
       
        <Image
          loader={customLoader}
          src={data?.images[0]}
          alt={data.name}
          width={200}
          height={200}
          className="mb-4  w-full  object-contain h-60 "
        />
  
      </CardHeader>

      <CardFooter className="mt-auto flex-col">
        <CardTitle className="text-base font-semibold w-full text-center">
          <Link href={navigateTo}>{data.productName}</Link>
        </CardTitle>
        <p className="mb-6 mt-2 break-words  text-sm">
          Model: {data && (data?.model || data?.modelNumber)}
        </p>
        <Button
          className="mx-auto hover:bg-[#0767BD] hover:text-white"
          variant="seeThrough"
          asChild
        >
          <Link href={navigateTo}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EquipmentCard;
