/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
const PricingCard = ({ plan, cn , price  } : { plan: any, cn: any, price: any }) => {

    return (
             <Card
              key={plan.name}
              className={cn(
                "relative flex flex-col border rounded-2xl shadow-sm transition-all duration-300",
                plan.highlighted
                  ? "bg-primary border-primary text-white  shadow-xl"
                  : "bg-white border-gray-200 text-gray-900"
              )}
            >
              <CardHeader className="pb-4">
                <CardTitle
                  className={cn(
                    "text-xl font-bold",
                    plan.highlighted ? "text-white" : "text-gray-900"
                  )}
                >
                  {plan.name}
                </CardTitle>
                <CardDescription
                  className={cn(
                    "text-sm leading-snug",
                    plan.highlighted ? "text-pink-100" : "text-gray-500"
                  )}
                >
                  {plan.description}
                </CardDescription>
                <div className="mt-4 flex items-end gap-1">
                  <span
                    className={cn(
                      "text-5xl font-extrabold",
                      plan.highlighted ? "text-white" : "text-gray-900"
                    )}
                  >
                    ${price}
                  </span>
                  <span
                    className={cn(
                      "text-sm mb-2",
                      plan.highlighted ? "text-pink-100" : "text-gray-400"
                    )}
                  >
                    /Month
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex-1 pb-2">
                <Button
                  className={cn(
                    "w-full font-semibold rounded-lg mb-6",
                    plan.highlighted
                      ? "bg-white text-primary hover:bg-pink-50"
                      : "bg-white text-primary border border-primary hover:bg-pink-50"
                  )}
                  variant="outline"
                >
                  Get Started Now
                </Button>

                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      {feature.included ? (
                        <Check
                          className={cn(
                            "w-4 h-4 mt-0.5 shrink-0",
                            plan.highlighted ? "text-white" : "text-[#F43F6F]"
                          )}
                        />
                      ) : (
                        <X
                          className={cn(
                            "w-4 h-4 mt-0.5 shrink-0",
                            plan.highlighted ? "text-pink-200" : "text-gray-300"
                          )}
                        />
                      )}
                      <span
                        className={cn(
                          feature.included
                            ? plan.highlighted
                              ? "text-white"
                              : "text-gray-700"
                            : plan.highlighted
                            ? "text-pink-200"
                            : "text-gray-400"
                        )}
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>

            
            </Card>
    );
};

export default PricingCard;