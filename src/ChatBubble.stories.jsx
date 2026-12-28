import React from "react";
import { ChatBubble } from "./ChatBubble";
import { controls, defaults, Surface } from "./demo";
import photo from "./chat/photo.png";
import heart from "./chat/heart.png";

const radio = (...options) => ({ options, control: "radio" });
const image = { src: photo, alt: "Силуэты пальм и города" };
const reaction = { emoji: <img src={heart} alt="Сердце" />, count: 12 };

export default {
  title: "Content/Chat bubbles",
  component: ChatBubble,
  parameters: { previewClass: "chat-preview" },
  args: {
    direction: "Incoming", bubblePosition: "Single", content: "Text",
    showAuthor: "Да", theme: defaults.theme,
    chatMessage: "Message"
  },
  argTypes: {
    direction: radio("Incoming", "Outgoing"),
    bubblePosition: radio("Single", "First", "Middle", "Last"),
    content: radio("Text", "Image + text"),
    showAuthor: radio("Да", "Нет"),
    theme: controls.theme, chatMessage: { control: "text" }
  }
};

export const Playground = {
  render: args => (
    <Surface theme={args.theme} surface="Surface-1">
      <ChatBubble direction={args.direction} position={args.bubblePosition}
        image={args.content === "Text" ? null : image} message={args.chatMessage}
        author={args.showAuthor === "Да" && "Author"} time="14:32"
        reactions={[reaction]} />
    </Surface>
  )
};
