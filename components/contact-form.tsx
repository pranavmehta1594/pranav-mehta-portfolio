"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  mobile: z.string().refine((val) => {
    // Basic validation based on minimum expected digits (excluding country code)
    // E.g., for India (+91), the value will be "91" + 10 digits = 12.
    // We do a loose check that it's at least 6 characters total.
    return val.length > 5;
  }, {
    message: "Please enter a valid mobile number.",
  }),
  subject: z.string().min(2, "Subject is required."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState("");
  const [isMobileFocused, setIsMobileFocused] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      mobile: "91", // Default to India
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setApiError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to send message");

      setIsSuccess(true);
      form.reset();
    } catch (err) {
      setApiError("Something went wrong. Please try again.");
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col gap-6 w-full py-8"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
          className="w-12 h-12 bg-white text-black flex items-center justify-center rounded-full mb-2"
        >
          <CheckCircle2 className="w-6 h-6" />
        </motion.div>

        <h3 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
          Message received.
        </h3>

        <p className="text-zinc-400 text-lg sm:text-xl leading-relaxed max-w-sm">
          Thanks for reaching out. I'll get back to you as soon as possible.
        </p>

        <button
          type="button"
          onClick={() => setIsSuccess(false)}
          className="mt-8 flex items-center gap-3 w-max text-sm font-mono text-zinc-500 uppercase tracking-[0.2em] hover:text-white transition-colors group"
        >
          Send another
          <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    );
  }

  const isSubmitting = form.formState.isSubmitting;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-8 w-full" noValidate>
        {apiError && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
            {apiError}
          </div>
        )}

        {/* Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="relative group space-y-0">
              <FormControl>
                <input
                  {...field}
                  type="text"
                  id="name"
                  required
                  className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent"
                  placeholder="What's your name?"
                />
              </FormControl>
              <label
                htmlFor="name"
                className="absolute left-0 top-4 text-zinc-500 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-white peer-valid:-top-3 peer-valid:text-xs peer-valid:text-zinc-500 cursor-text"
              >
                What's your name?
              </label>
              <FormMessage className="text-red-400 text-sm mt-2" />
            </FormItem>
          )}
        />

        {/* Email */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="relative group space-y-0">
              <FormControl>
                <input
                  {...field}
                  type="email"
                  id="email"
                  required
                  className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent"
                  placeholder="Your email address"
                />
              </FormControl>
              <label
                htmlFor="email"
                className="absolute left-0 top-4 text-zinc-500 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-white peer-valid:-top-3 peer-valid:text-xs peer-valid:text-zinc-500 cursor-text"
              >
                Your email address
              </label>
              <FormMessage className="text-red-400 text-sm mt-2" />
            </FormItem>
          )}
        />

        {/* Mobile */}
        <FormField
          control={form.control}
          name="mobile"
          render={({ field }) => (
            <FormItem className="relative group space-y-0">
              <FormControl>
                <PhoneInput
                  country={"in"}
                  value={field.value}
                  onChange={field.onChange}
                  inputProps={{
                    name: "mobile",
                    required: true,
                    id: "mobile",
                    onFocus: () => setIsMobileFocused(true),
                    onBlur: (e: any) => {
                      field.onBlur();
                      setIsMobileFocused(false);
                    },
                  }}
                  inputStyle={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    borderBottom: isMobileFocused
                      ? "1px solid white"
                      : "1px solid rgba(255,255,255,0.2)",
                    borderRadius: 0,
                    padding: "1rem 0 1rem 3.5rem",
                    color: "white",
                    fontSize: "1rem",
                    outline: "none",
                    transition: "border-color 0.2s",
                  }}
                  buttonStyle={{
                    background: "transparent",
                    border: "none",
                    borderBottom: isMobileFocused
                      ? "1px solid white"
                      : "1px solid rgba(255,255,255,0.2)",
                    borderRadius: 0,
                    padding: "0 8px",
                    transition: "border-color 0.2s",
                  }}
                  dropdownStyle={{
                    backgroundColor: "#18181b",
                    color: "white",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                  containerStyle={{
                    width: "100%",
                  }}
                />
              </FormControl>
              <label
                htmlFor="mobile"
                className={`absolute left-0 -top-3 text-xs transition-all cursor-text ${
                  isMobileFocused ? "text-white" : "text-zinc-500"
                }`}
                style={{ pointerEvents: "none" }}
              >
                Your mobile number
              </label>
              <FormMessage className="text-red-400 text-sm mt-2" />
            </FormItem>
          )}
        />

        {/* Subject */}
        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem className="relative group space-y-0">
              <FormControl>
                <input
                  {...field}
                  type="text"
                  id="subject"
                  required
                  className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent"
                  placeholder="Subject"
                />
              </FormControl>
              <label
                htmlFor="subject"
                className="absolute left-0 top-4 text-zinc-500 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-white peer-valid:-top-3 peer-valid:text-xs peer-valid:text-zinc-500 cursor-text"
              >
                Subject
              </label>
              <FormMessage className="text-red-400 text-sm mt-2" />
            </FormItem>
          )}
        />

        {/* Message */}
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="relative group space-y-0 mt-2">
              <FormControl>
                <textarea
                  {...field}
                  id="message"
                  required
                  rows={4}
                  className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent resize-none"
                  placeholder="Tell me about your project"
                />
              </FormControl>
              <label
                htmlFor="message"
                className="absolute left-0 top-4 text-zinc-500 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-white peer-valid:-top-3 peer-valid:text-xs peer-valid:text-zinc-500 cursor-text"
              >
                Tell me about your project...
              </label>
              <FormMessage className="text-red-400 text-sm mt-2" />
            </FormItem>
          )}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 flex items-center justify-center gap-3 w-full sm:w-auto self-start px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 hover:scale-105 active:scale-95 transition-all disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <ArrowUpRight className="w-5 h-5" />
          )}
        </button>
      </form>
    </Form>
  );
}
