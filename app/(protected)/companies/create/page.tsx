"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { SquareChevronLeft } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import MultiSelectWithChips from "@/components/insights-select";

export const companySchema = z.object({
  name: z.string().min(3),
  key_person: z.string().min(3),
  revenue: z.string().default("0").optional(),
  profit: z.string().default("0").optional(),
  ebitda: z.string().default("0").optional(),
  grossMargin: z.string().default("0").optional(),
  insights: z.array(z.string()).optional(),
});

type Company = {
  name: string;
  key_person: string;
  revenue?: string | undefined;
  profit?: string | undefined;
  ebitda?: string | undefined;
  grossMargin?: string | undefined;
  insights?: string[] | undefined;
};

async function createCompany(newCompany: Company): Promise<Company> {
  const response = await fetch("http://localhost:3000/api/companies", {
    method: "POST",
    body: JSON.stringify(newCompany),
  });
  return response.json();
}

export default function CreateCompany() {
  const [insights, setInsights] = useState([]);
  const [selectedInsights, setSelectedInsights] = useState([]);

  const router = useRouter();

  const { mutate, error, isPending, isError, isSuccess } = useMutation({
    mutationFn: createCompany,
  });

  const form = useForm<z.infer<typeof companySchema>>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      name: "",
      key_person: "",
      revenue: "0",
      profit: "0",
      ebitda: "0",
      grossMargin: "0",
      insights: [],
    },
    mode: "onChange",
  });

  const onSubmit = (data: z.infer<typeof companySchema>) => {
    data.insights = insights;
    mutate(data);
  };

  const insightsHandler = (newInsights: any) => {
    setInsights(newInsights);
    setSelectedInsights(newInsights);
  };

  useEffect(() => {
    if (isSuccess) {
      form.reset();
      setSelectedInsights([]);
    }
  }, [isSuccess]);

  // Form errors for cleaner access
  const companyError = form.formState.errors.name;
  const keyPersonError = form.formState.errors.key_person;
  const revenueError = form.formState.errors.revenue;
  return (
    <div className="@container/main p-4 xl:group-data-[theme-content-layout=centered]/layout:container xl:group-data-[theme-content-layout=centered]/layout:mx-auto">
      <div className="mx-auto max-w-(--breakpoint-lg)">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <div className="space-y-4">
              <div className="mb-4 flex flex-col justify-between space-y-4 lg:flex-row lg:items-center lg:space-y-2">
                <div className="flex items-center gap-4">
                  <Button
                    variant={"outline"}
                    type="button"
                    onClick={() => {
                      router.push("/companies");
                      router.refresh();
                    }}
                  >
                    <SquareChevronLeft />
                  </Button>
                  <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
                    Add Company
                  </h1>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      console.log("navigating to /companies");
                      router.push("/companies");
                      router.refresh();
                    }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="default" disabled={isPending}>
                    {isPending && <Spinner />}
                    Publish
                  </Button>
                </div>
              </div>
              <div className="grid gap-4 lg:grid-cols-6">
                <div className="space-y-4 lg:col-span-4">
                  <Card>
                    <CardHeader>Company Detail</CardHeader>
                    <CardContent className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel htmlFor="name">Company Name</FormLabel>
                            <FormControl>
                              <Input
                                id="name"
                                type="text"
                                placeholder=""
                                disabled={isPending}
                                autoComplete="name"
                                aria-invalid={!!companyError}
                                aria-describedby={
                                  companyError ? "company-error" : undefined
                                }
                                {...field}
                              />
                            </FormControl>
                            <FormMessage id="company-error" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="key_person"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel htmlFor="key_person">
                              Key Person
                            </FormLabel>
                            <FormControl>
                              <Input
                                id="key_person"
                                type="text"
                                placeholder=""
                                disabled={isPending}
                                autoComplete="key_person"
                                aria-invalid={!!keyPersonError}
                                aria-describedby={
                                  keyPersonError
                                    ? "key_person-error"
                                    : undefined
                                }
                                {...field}
                              />
                            </FormControl>
                            <FormMessage id="key_person-error" />
                          </FormItem>
                        )}
                      />
                      <div className="grid gap-4 lg:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="revenue"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel htmlFor="name">Revenue</FormLabel>
                              <FormControl>
                                <Input
                                  id="revenue"
                                  type="text"
                                  placeholder=""
                                  disabled={isPending}
                                  autoComplete="revenue"
                                  aria-invalid={!!revenueError}
                                  aria-describedby={
                                    revenueError ? "revenue-error" : undefined
                                  }
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage id="company-error" />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="profit"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel htmlFor="name">Profit</FormLabel>
                              <FormControl>
                                <Input
                                  id="profit"
                                  type="text"
                                  placeholder=""
                                  disabled={isPending}
                                  autoComplete="profit"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage id="company-error" />
                            </FormItem>
                          )}
                        />
                      </div>
                      <div className="grid gap-4 lg:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="ebitda"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel htmlFor="name">EBITDA</FormLabel>
                              <FormControl>
                                <Input
                                  id="ebitda"
                                  type="text"
                                  placeholder=""
                                  disabled={isPending}
                                  autoComplete="ebitda"
                                  {...field}
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="grossMargin"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel htmlFor="name">Gross Margin</FormLabel>
                              <FormControl>
                                <Input
                                  id="grossMargin"
                                  type="text"
                                  placeholder=""
                                  disabled={isPending}
                                  autoComplete="grossMargin"
                                  {...field}
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="space-y-4 lg:col-span-2">
                  <Card>
                    <CardHeader>Insights</CardHeader>
                    <CardContent>
                      <MultiSelectWithChips
                        insightsHandler={insightsHandler}
                        selectedInsights={selectedInsights}
                      />
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
