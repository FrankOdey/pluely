import { Card, CardContent, CardDescription, CardTitle } from "./ui";

const Contribute = () => {
  return (
    <Card className="w-full">
      <CardContent className="flex flex-col gap-4 p-4 py-0 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2 md:max-w-[70%]">
          <CardTitle className="text-xs lg:text-sm">
            Contribute to Syntra
          </CardTitle>
          <CardDescription className="text-[10px] lg:text-xs">
            Help us improve Syntra by reporting bugs.
          </CardDescription>
        </div>

      </CardContent>
    </Card>
  );
};

export default Contribute;
