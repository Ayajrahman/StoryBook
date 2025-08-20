import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: { type: "radio" }, options: ["filled", "outlined", "ghost"] },
    size: { control: { type: "radio" }, options: ["sm", "md", "lg"] },
    type: { control: { type: "radio" }, options: ["text", "password", "email"] },
  },
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const TextField: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
    helperText: "Helper text here",
    variant: "outlined",
    size: "md",
    type: "text",
    showClearButton: true,
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    invalid: true,
    errorMessage: "Invalid email address",
    variant: "outlined",
    size: "md",
    type: "email",
  },
};

export const PasswordField: Story = {
  args: {
    label: "Password",
    placeholder: "Enter your password",
    type: "password",
    showPasswordToggle: true,
    variant: "filled",
    size: "md",
  },
};

export const DisabledField: Story = {
  args: {
    label: "Disabled Input",
    placeholder: "Cannot type here",
    disabled: true,
    variant: "ghost",
    size: "md",
  },
};
