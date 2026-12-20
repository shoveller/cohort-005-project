import { useState } from "react";
import { useFetcher } from "react-router";
import type { Route } from "../../routes/+types/courses.$slug.lessons.$lessonId";
import { describeNoteDraft, type NoteDraft } from "~/modules/lesson-note";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Textarea } from "~/components/ui/textarea";
import { NotebookPen } from "lucide-react";
import { cn, formatRelativeTime } from "~/lib/utils";

export function LessonNote({
  note,
}: {
  note: Route.ComponentProps["loaderData"]["note"];
}) {
  const fetcher = useFetcher<{ ok: boolean; error?: string }>();
  const [body, setBody] = useState(note?.body ?? "");
  const isSaving = fetcher.state !== "idle";
  const error = fetcher.data?.error;

  return (
    <Card className="mb-8">
      <CardContent className="p-6">
        <div className="mb-1 flex items-center gap-2">
          <NotebookPen className="size-5 text-primary" />
          <h2 className="text-xl font-semibold">Your notes</h2>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">
          Only you can read these. Jot things down while you watch.
        </p>

        <fetcher.Form method="post" className="space-y-2">
          <input type="hidden" name="intent" value="save-note" />
          <Textarea
            name="body"
            rows={4}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Write a note for this lesson..."
            aria-label="Your notes"
          />
          <NoteFooter
            isSaving={isSaving}
            error={error}
            updatedAt={note?.updatedAt}
            draft={describeNoteDraft(body)}
          />
        </fetcher.Form>
      </CardContent>
    </Card>
  );
}

function NoteFooter({
  isSaving,
  error,
  updatedAt,
  draft,
}: {
  isSaving: boolean;
  error: string | undefined;
  updatedAt: string | undefined;
  draft: NoteDraft;
}) {
  return (
    <div className="flex items-center gap-3">
      <Button
        type="submit"
        size="sm"
        disabled={isSaving || draft.empty || draft.tooLong}
      >
        {isSaving ? "Saving..." : "Save note"}
      </Button>
      {error && <span className="text-sm text-destructive">{error}</span>}
      {!error && updatedAt && (
        <span
          suppressHydrationWarning
          className="text-xs text-muted-foreground"
        >
          Last edited {formatRelativeTime(updatedAt)}
        </span>
      )}
      <span
        className={cn(
          "ml-auto text-xs",
          draft.tooLong ? "text-destructive" : "text-muted-foreground"
        )}
      >
        {draft.length} / {draft.limit}
      </span>
    </div>
  );
}
