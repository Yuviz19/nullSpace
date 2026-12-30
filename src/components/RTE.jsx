import { useId } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { Controller } from "react-hook-form";

export default function RTE({
  name,
  control,
  label,
  defaultValue = "",
  rules,
}) {
  const id = useId();

  return (
    <div>
      {label && <label htmlFor={id}>{label}</label>}
      <Controller
        name={name || "content"}
        control={control}
        rules={rules}
        render={({ field: { onChange } }) => (
          <Editor
            id={id}
            initialValue={defaultValue}
            onEditorChange={onChange}
            init={{
              branding: false,
              height: 500,
              menubar: true,
              plugins: [
                "advlist autolink lists link image charmap print preview anchor",
                "searchreplace visualblocks code fullscreen",
                "insertdatetime media table paste code help wordcount",
              ],
              toolbar:
                "undo redo | formatselect bold italic backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help",
            }}
          />
        )}
      />
    </div>
  );
}
