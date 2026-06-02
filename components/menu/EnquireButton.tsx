"use client";

import {
  buildCateringEnquiryLink,
  buildPassEnquiryLink,
  buildPlatterEnquiryLink,
} from "@/lib/handoff/whatsapp";

type EnquireProps =
  | { kind: "platter"; name: string; price: number; label?: string; className?: string }
  | { kind: "pass"; plan: string; label?: string; className?: string }
  | { kind: "catering"; label?: string; className?: string };

export function EnquireButton(props: EnquireProps) {
  function open() {
    let href: string;
    if (props.kind === "platter") href = buildPlatterEnquiryLink(props.name, props.price);
    else if (props.kind === "pass") href = buildPassEnquiryLink(props.plan);
    else href = buildCateringEnquiryLink();
    window.open(href, "_blank");
  }

  return (
    <button type="button" onClick={open} className={props.className}>
      {props.label ?? "Enquire"}
    </button>
  );
}
