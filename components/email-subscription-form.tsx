"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Toast } from "@/components/ui/toast";

const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type EmailFormData = z.infer<typeof emailSchema>;

interface EmailSubscriptionFormProps {
  productName: string;
}

export function EmailSubscriptionForm({ productName }: EmailSubscriptionFormProps) {
  const [showToast, setShowToast] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
  });

  const onSubmit = async (data: EmailFormData) => {
    // Store in localStorage for now
    const subscriptions = JSON.parse(
      localStorage.getItem("emailSubscriptions") || "[]"
    );
    subscriptions.push({
      email: data.email,
      product: productName,
      date: new Date().toISOString(),
    });
    localStorage.setItem("emailSubscriptions", JSON.stringify(subscriptions));

    setShowToast(true);
    reset();
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Input
            type="email"
            placeholder="Enter your email address"
            {...register("email")}
            className="w-full"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Subscribing..." : "Subscribe to be notified"}
        </Button>
      </form>
      {showToast && (
        <Toast
          message="Thank you! We&apos;ll notify you when this product is available."
          onClose={() => setShowToast(false)}
        />
      )}
    </>
  );
}

