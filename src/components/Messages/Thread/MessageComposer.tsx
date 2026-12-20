import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type Key } from "react";
import { Group, TextArea, TextField } from "react-aria-components";
import { Button } from "@react-spectrum/s2/Button";
import { CloseButton } from "@react-spectrum/s2/CloseButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import Checkmark from "@react-spectrum/s2/icons/Checkmark";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { MenuTrigger, Menu, MenuItem, Text } from "@react-spectrum/s2/Menu";
import ImageIcon from "@react-spectrum/s2/icons/Image";
import FileIcon from "@react-spectrum/s2/icons/File";
import Add from "@react-spectrum/s2/icons/Add";
import Send from "@react-spectrum/s2/icons/Send";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageAttachmentCard from "./MessageAttachmentCard";
import type { MessageAttachment, MessageComposition, MessagePerson } from "../messages.types";
import { MessageQuote } from "./MessageComposition";
import css from "./MessageComposer.module.css";

interface MessageComposerProps {
  name: string;
  onSend: (text: string, attachments?: MessageAttachment[], replyToId?: string, sendId?: string) => void | Promise<void>;
  live?: boolean;
  composition: MessageComposition | null;
  mentionPeople: MessagePerson[];
  onCancelComposition: () => void;
  onEditText: (text: string) => void;
  onSaveEdit: (id: string, text: string) => void;
}

const composerRowStyle = style({
  backgroundColor: "layer-2",
  borderStyle: "solid",
  borderWidth: 1,
  borderColor: "gray-400",
  borderRadius: "full",
});

const attachmentPanelStyle = style({
  backgroundColor: "layer-2",
  borderRadius: "lg",
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: "gray-200",
  boxShadow: "elevated",
});
const attachmentOptionStyle = style({ width: "full" });

const inputStyle = style({
  font: "body",
  color: "neutral",
  backgroundColor: "transparent",
  borderWidth: 0,
  outlineStyle: "none",
  padding: 0,
});

function resizeInput(input: HTMLTextAreaElement) {
  const computed = window.getComputedStyle(input);
  const lineHeight = Number.parseFloat(computed.lineHeight)
    || Number.parseFloat(computed.fontSize) * 1.5;
  input.style.height = "auto";
  const contentHeight = input.scrollHeight;
  const minHeight = Math.ceil(lineHeight);
  const maxHeight = Math.ceil(lineHeight * 5);
  input.style.height = `${Math.max(minHeight, Math.min(contentHeight, maxHeight))}px`;
  input.style.overflowY = contentHeight > maxHeight ? "auto" : "hidden";
}

const contextText = style({ font: "detail-sm", color: "neutral-subdued", margin: 0 });
const footerSurface = style({ backgroundColor: "layer-2" });
const suggestionSurface = style({ backgroundColor: "gray-100" });
const selectedSuggestion = style({ backgroundColor: "gray-200", borderRadius: "sm" });

export default function MessageComposer({ name, onSend, live, composition, mentionPeople, onCancelComposition, onEditText, onSaveEdit }: MessageComposerProps) {
  const [pending, setPending] = useState(false);
  const [sendError, setSendError] = useState("");
  const sending = useRef(false);
  const attempt = useRef<{ text: string; attachmentId?: string; id: string } | null>(null);
  const [draft, setDraft] = useState("");
  const [mobileAttachmentOpen, setMobileAttachmentOpen] = useState(false);
  const attachmentPanelId = useId();
  const mobileAttachmentRef = useRef<HTMLDivElement>(null);
  const [attachments, setAttachments] = useState<MessageAttachment[]>([]);
  const editing = composition?.kind === "edit";
  const value = composition?.kind === "edit" ? composition.text : draft;
  const canSend = editing
    ? Boolean(value.trim() && value.trim() !== composition.message.text)
    : Boolean(value.trim() || attachments.length);
  const [cursor, setCursor] = useState(0);
  const [dismissedMention, setDismissedMention] = useState<string | null>(null);
  const [activeMention, setActiveMention] = useState(0);
  const contextKey = composition ? composition.kind + ":" + composition.message.id : null;
  const match = value.slice(0, cursor).match(/(?:^|\s)@([^\s@]*)$/);
  const mentionKey = match ? value.slice(0, cursor) : null;
  const suggestions = match && mentionKey !== dismissedMention
    ? mentionPeople.filter(person => person.name.toLowerCase().includes(match[1].toLowerCase()))
    : [];
  const selectedMention = suggestions.length ? activeMention % suggestions.length : 0;
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const mediaPicker = useRef<HTMLInputElement>(null);
  const filePicker = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!mobileAttachmentOpen) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    function close() { setMobileAttachmentOpen(false); }
    function outside(event: Event) {
      const target = event.target;
      if (target instanceof Node && !mobileAttachmentRef.current?.contains(target)) {
        close();
      }
    }
    function escape(event: WindowEventMap["keydown"]) {
      if (event.key !== "Escape" || event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      const region = mobileAttachmentRef.current;
      if (region?.contains(document.activeElement)) {
        region.querySelector<HTMLButtonElement>("[data-attachment-trigger-wrapper] button")?.focus({ preventScroll: true });
      }
      close();
    }
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside, true);
    document.addEventListener("keydown", escape, true);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside, true);
      document.removeEventListener("keydown", escape, true);
      desktop.removeEventListener("change", close);
    };
  }, [mobileAttachmentOpen]);

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (input) resizeInput(input);
  }, [value]);

  useLayoutEffect(() => {
    if (!contextKey) return;
    const frame = requestAnimationFrame(() => {
      const input = inputRef.current;
      input?.focus({ preventScroll: true });
      if (input) input.setSelectionRange(input.value.length, input.value.length);
    });
    return () => cancelAnimationFrame(frame);
  }, [contextKey]);

  useLayoutEffect(() => {
    const input = inputRef.current;
    const field = input?.parentElement;
    if (!input || !field) return;

    let previousWidth = field.clientWidth;
    const observer = new ResizeObserver(() => {
      if (field.clientWidth === previousWidth) return;
      previousWidth = field.clientWidth;
      resizeInput(input);
    });
    observer.observe(field);
    let active = true;
    // Font loading can change the measured line height without changing the field width.
    void document.fonts.ready.then(() => {
      if (active) resizeInput(input);
    });
    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);

  function updateValue(text: string) {
    setMobileAttachmentOpen(false);
    if (editing) onEditText(text);
    else setDraft(text);
    setCursor(inputRef.current?.selectionStart ?? text.length);
    setActiveMention(0);
    setDismissedMention(null);
  }

  function chooseMention(person: MessagePerson) {
    if (!match) return;
    const start = cursor - match[1].length - 1;
    const inserted = "@" + person.name + " ";
    const next = value.slice(0, start) + inserted + value.slice(cursor);
    updateValue(next);
    const position = start + inserted.length;
    setCursor(position);
    requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true });
      inputRef.current?.setSelectionRange(position, position);
    });
  }

  function cancelComposition() {
    onCancelComposition();
    setDismissedMention(null);
    setActiveMention(0);
    requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
  }

  async function send() {
    const text = value.trim();
    if (!canSend || sending.current) return;
    setMobileAttachmentOpen(false);
    if (composition?.kind === "edit") {
      onSaveEdit(composition.message.id, text);
    } else {
      if (live) {
        const attachmentId = attachments[0]?.id;
        if (attempt.current?.text !== text || attempt.current.attachmentId !== attachmentId) {
          attempt.current = { text, attachmentId, id: crypto.randomUUID() };
        }
        sending.current = true;
        setPending(true);
        setSendError("");
        try {
          await onSend(text, attachments, undefined, attempt.current.id);
          attempt.current = null;
        } catch (error) {
          setSendError(error instanceof Error ? error.message : "Could not send the message.");
          return;
        } finally {
          sending.current = false;
          setPending(false);
        }
      } else {
        onSend(text, attachments, composition?.message.id);
      }
      setDraft("");
      setAttachments([]);
      onCancelComposition();
    }
    setCursor(0);
    setDismissedMention(null);
    setActiveMention(0);
    inputRef.current?.focus({ preventScroll: true });
  }

  function openAttachmentPicker(key: Key) {
    const picker = key === "media" ? mediaPicker.current : key === "files" ? filePicker.current : null;
    if (!picker) return;
    setMobileAttachmentOpen(false);
    picker.value = "";
    // Invoke synchronously from the menu action to retain browser user activation.
    picker.click();
  }

  function selectFiles(files: FileList | null) {
    if (sending.current || !files?.length) return;
    const selected = Array.from(files, file => ({ id: crypto.randomUUID(), file }));
    if (live && (files.length !== 1 || files[0].size > 20 * 1024 * 1024)) {
      setSendError("Choose one attachment up to 20 MB.");
      return;
    }
    setSendError("");
    setAttachments(current => live ? selected : [...current, ...selected]);
  }

  function removeAttachment(id: string) {
    if (sending.current) return;
    setAttachments(current => current.filter(item => item.id !== id));
    inputRef.current?.focus({ preventScroll: true });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
    if (suggestions.length) {
      if (event.key === "Escape") {
        event.preventDefault();
        setDismissedMention(mentionKey);
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        setActiveMention((selectedMention + (event.key === "ArrowDown" ? 1 : suggestions.length - 1)) % suggestions.length);
        return;
      }
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        chooseMention(suggestions[selectedMention]);
        return;
      }
    }
    if (event.key === "Escape" && composition) {
      event.preventDefault();
      cancelComposition();
      return;
    }
    if (
      event.key !== "Enter"
      || event.shiftKey
      || event.nativeEvent.isComposing
      || event.nativeEvent.keyCode === 229
      || !window.matchMedia("(min-width: 48rem) and (pointer: fine)").matches
    ) return;

    event.preventDefault();
    send();
  }

  return (
    <footer className={`shrink-0 border-0 px-4 pb-[max(12px,env(safe-area-inset-bottom))] md:px-6 ${footerSurface}`}>
      {sendError && <p role="alert" className="pb-2">{sendError}</p>}
      <form
        className="w-full"
        onSubmit={event => { event.preventDefault(); send(); }}
      >
        <Group
          aria-label="Message composer"
          className="flex min-h-10 flex-col justify-center gap-2"
        >
          {composition && (
            <div className="flex min-w-0 items-start gap-2">
              <div className="min-w-0 flex-1">
                <p className={contextText}>
                  {editing ? "Editing message" : "Replying to " + (composition.message.isOwn ? "yourself" : composition.message.sender)}
                </p>
                <MessageQuote message={composition.message} />
              </div>
              <CloseButton size="M" aria-label={editing ? "Cancel editing" : "Cancel reply"} onPress={cancelComposition} />
            </div>
          )}
          {suggestions.length > 0 && (
            <div className={`min-w-0 rounded-lg p-2 ${suggestionSurface}`}>
              <p className={contextText} role="status">
                {suggestions.length} mention suggestions · {suggestions[selectedMention].name} selected
              </p>
              <ul aria-label="Mention suggestions" className="m-0 max-h-32 list-none overflow-y-auto p-0">
                {suggestions.map((person, index) => (
                  <li key={person.id} className={index === selectedMention ? selectedSuggestion : undefined}>
                    <ActionButton isQuiet size="M" aria-label={`Mention ${person.name}`} onPress={() => chooseMention(person)}>
                      <Avatar src={person.avatarSrc} size={20} alt="" />
                      {person.name}
                    </ActionButton>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {!editing && attachments.length > 0 && (
            <ul aria-label="Selected attachments" className="m-0 flex max-h-36 min-w-0 flex-col gap-2 overflow-y-auto list-none p-0">
              {attachments.map(attachment => (
                <li key={attachment.id} className="min-w-0">
                  <MessageAttachmentCard attachment={attachment} onRemove={() => removeAttachment(attachment.id)} />
                </li>
              ))}
            </ul>
          )}
          <div className={`relative flex min-w-0 items-end gap-1 p-1 ${composerRowStyle}`}>
            {!editing && (
              <div className={`flex min-h-10 min-w-10 shrink-0 items-center justify-center ${css.action}`}>
                <div className="hidden md:flex">
                  <MenuTrigger direction="top" align="start">
                  <ActionButton
                    isQuiet
                    size="M"
                    aria-label="Add attachments"
                    UNSAFE_className={css.attachmentTrigger}
                  >
                    <Add />
                  </ActionButton>
                  <Menu onAction={openAttachmentPicker}>
                    <MenuItem id="media" textValue="Photos & videos">
                      <ImageIcon />
                      <Text slot="label">Photos &amp; videos</Text>
                    </MenuItem>
                    <MenuItem id="files" textValue="Files">
                      <FileIcon />
                      <Text slot="label">Files</Text>
                    </MenuItem>
                  </Menu>
                  </MenuTrigger>
                </div>
                <div ref={mobileAttachmentRef} className="flex md:hidden">
                  <div data-attachment-trigger-wrapper>
                    <ActionButton
                      isQuiet
                      size="M"
                      aria-label="Add attachments"
                      aria-expanded={mobileAttachmentOpen}
                      aria-controls={mobileAttachmentOpen ? attachmentPanelId : undefined}
                      preventFocusOnPress
                      onPress={() => setMobileAttachmentOpen(open => !open)}
                      UNSAFE_className={css.attachmentTrigger}
                    >
                      <Add />
                    </ActionButton>
                  </div>
                  {mobileAttachmentOpen && (
                    <div
                      id={attachmentPanelId}
                      role="group"
                      aria-label="Attachment options"
                      className={`absolute bottom-full left-0 z-20 mb-2 flex w-max max-w-full flex-col gap-1 p-2 ${attachmentPanelStyle}`}
                    >
                      <ActionButton
                        size="M"
                        isQuiet
                        preventFocusOnPress
                        styles={attachmentOptionStyle}
                        UNSAFE_className={css.attachmentOption}
                        onPress={() => openAttachmentPicker("media")}
                      >
                        <ImageIcon />
                        <Text>Photos &amp; videos</Text>
                      </ActionButton>
                      <ActionButton
                        size="M"
                        isQuiet
                        preventFocusOnPress
                        styles={attachmentOptionStyle}
                        UNSAFE_className={css.attachmentOption}
                        onPress={() => openAttachmentPicker("files")}
                      >
                        <FileIcon />
                        <Text>Files</Text>
                      </ActionButton>
                    </div>
                  )}
                </div>
                <input
                  ref={mediaPicker}
                  type="file"
                  hidden
                  accept="image/*,video/*"
                  multiple={!live}
                  onClick={event => event.stopPropagation()}
                  onChange={event => selectFiles(event.currentTarget.files)}
                />
                <input
                  ref={filePicker}
                  type="file"
                  hidden
                  multiple={!live}
                  onClick={event => event.stopPropagation()}
                  onChange={event => selectFiles(event.currentTarget.files)}
                />
              </div>
            )}
            <TextField
              aria-label={`Message ${name}`}
              value={value}
              onChange={updateValue}
              className={`flex min-h-10 min-w-0 flex-1 items-center py-1.5 ${editing ? "pl-3" : ""}`}
            >
              <TextArea
                ref={inputRef}
                rows={1}
                readOnly={pending}
                placeholder={editing ? "Edit message..." : "Write a message..."}
                onSelect={event => { setCursor(event.currentTarget.selectionStart); setActiveMention(0); }}
                onKeyDown={handleKeyDown}
                className={`block min-h-[1lh] w-full resize-none ${inputStyle}`}
              />
            </TextField>
            <div className={`flex min-h-10 min-w-10 shrink-0 items-center justify-center ${css.action}`}>
              <Button variant="primary" size="M" type="submit" aria-label={editing ? "Save edit" : "Send message"} isDisabled={!canSend} isPending={pending} UNSAFE_className={css.sendButton}>
                {editing ? <Checkmark /> : <Send />}
              </Button>
            </div>
          </div>
        </Group>
      </form>
    </footer>
  );
}
