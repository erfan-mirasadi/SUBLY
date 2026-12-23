"use client";
import { useActionState } from "react";
import Button from "@/src/components/Button";
import { submitReceipt } from "./actions";

export default function ReceiptForm({ code }) {
  const [state, submit, isPending] = useActionState(submitReceipt.bind(null, code), {});

  return (
    <form action={submit} className="mt-6 space-y-4 border-t border-white/10 pt-6">
      <h3 className="font-bold">ارسال رسید پرداخت</h3>
      <label className="flex flex-col gap-2 text-sm">
        <span>شماره پیگیری بانکی</span>
        <input
          name="reference"
          dir="ltr"
          maxLength={100}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm">
        <span>تصویر رسید (JPG، PNG، WebP یا PDF، حداکثر ۴ مگابایت)</span>
        <input
          type="file"
          name="receipt"
          accept="image/jpeg,image/png,image/webp,application/pdf"
          className="block w-full text-sm file:me-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-white"
        />
      </label>
      {state.error && (
        <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-200">
          {state.error}
        </p>
      )}
      <Button loading={isPending}>ارسال رسید</Button>
    </form>
  );
}
