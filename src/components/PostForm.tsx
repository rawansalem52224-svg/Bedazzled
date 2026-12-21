"use client";

import { useActionState, useState } from "react";
import type { PostFormState } from "@/lib/actions/posts";
import { blogCategories } from "@/lib/data";
import type { Post } from "@/lib/types";
import RichTextEditor from "@/components/RichTextEditor";
import {
  errorClass,
  hintClass,
  inputClass,
  labelClass,
  primaryButtonClass,
  textareaClass,
} from "@/components/forms";

const initialState: PostFormState = { status: "idle" };

export function PostForm({
  action,
  defaults,
  submitLabel,
  savedNotice,
}: {
  action: (prevState: PostFormState, formData: FormData) => Promise<PostFormState>;
  defaults?: Partial<Post>;
  submitLabel: string;
  savedNotice?: boolean;
}) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [content, setContent] = useState(defaults?.content ?? "");
  const message = state.message ?? (savedNotice ? "Draft saved. Publish it when it's ready." : undefined);

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <div>
        <label htmlFor="title" className={labelClass}>
          Title
        </label>
        <input id="title" name="title" required maxLength={200} defaultValue={defaults?.title} className={`${inputClass} text-lg`} />
      </div>

      <div>
        <label htmlFor="category" className={labelClass}>
          Category
        </label>
        <select id="category" name="category" required defaultValue={defaults?.category ?? ""} className={inputClass}>
          <option value="" disabled>
            Choose a category
          </option>
          {blogCategories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="excerpt" className={labelClass}>
          Summary
        </label>
        <p className={hintClass}>One or two sentences shown on the Stories page.</p>
        <textarea id="excerpt" name="excerpt" required rows={2} maxLength={500} defaultValue={defaults?.excerpt} className={textareaClass} />
      </div>

      <div>
        <label htmlFor="cover_image" className={labelClass}>
          Cover image link
        </label>
        <p className={hintClass}>Optional. Must start with https://</p>
        <input id="cover_image" name="cover_image" type="url" placeholder="https://" defaultValue={defaults?.cover_image ?? ""} className={inputClass} />
      </div>

      <div>
        <p className={labelClass}>Story</p>
        <div className="mt-1.5">
          <RichTextEditor value={content} onChange={setContent} />
        </div>
        <input type="hidden" name="content" value={content} />
      </div>

      {message && (
        <p role="status" className={state.status === "error" ? errorClass : "text-sm text-emerald-700"}>
          {message}
        </p>
      )}

      <button type="submit" disabled={isPending} className={`${primaryButtonClass} self-start`}>
        {isPending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
