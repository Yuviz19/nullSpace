import { useCallback, useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import Button from "../Button.jsx";
import Input from "../Input.jsx";
import Select from "../Select.jsx";
import RTE from "../RTE.jsx";
import appwriteService from "../../appwrite/config.service.js";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

export default function PostForm({ post }) {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    getValues,
    formState: { errors, dirtyFields },
  } = useForm({
    defaultValues: {
      title: post?.title || "",
      slug: post?.slug || "",
      content: post?.content || "",
      status: post?.status || "draft",
    },
  });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  const [submitError, setSubmitError] = useState("");

  const submit = async (data) => {
    setSubmitError("");
    const fileInput = data.image?.[0];

    if (post) {
      const file = fileInput
        ? await appwriteService.uploadFile(fileInput)
        : null;
      if (fileInput && !file) {
        setSubmitError("Failed to upload image");
        return;
      }

      const dbPost = await appwriteService.updatePost(post.$id, {
        title: data.title,
        content: data.content,
        status: data.status,
        featuredImage: file ? file.$id : undefined,
      });

      if (!dbPost) {
        setSubmitError("Failed to update post");
        return;
      }

      if (file && post.featuredImage) {
        await appwriteService.deleteFile(post.featuredImage);
      }
      navigate(`/post/${dbPost.$id}`);
    } else {
      const file = await appwriteService.uploadFile(fileInput);
      if (!file) {
        setSubmitError("Failed to upload image");
        return;
      }

      const dbPost = await appwriteService.createPost({
        title: data.title,
        slug: data.slug,
        content: data.content,
        status: data.status,
        featuredImage: file.$id,
        createdBy: userData.$id,
      });

      if (!dbPost) {
        setSubmitError("Failed to create post");
        return;
      }

      navigate(`/post/${dbPost.$id}`);
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value == "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s+/g, "-");
    }
    return "";
  }, []);

  const title = useWatch({ control, name: "title" });

  useEffect(() => {
    if (dirtyFields.title) {
      setValue("slug", slugTransform(title), { shouldValidate: true });
    }
  }, [title, dirtyFields.title, slugTransform, setValue]);

  return (
    <form onSubmit={handleSubmit(submit)}>
      {submitError && <p>{submitError}</p>}
      <div>
        <Input
          label="Title: "
          placeholder="Title"
          className=""
          {...register("title", { required: "Title is required" })}
        />
        {errors.title && <p>{errors.title.message}</p>}
        <Input
          label="Slug: "
          placeholder="Slug"
          className=""
          {...register("slug", { required: "Slug is required" })}
          onInput={(e) =>
            setValue("slug", slugTransform(e.currentTarget.value), {
              shouldValidate: true,
            })
          }
        />
        {errors.slug && <p>{errors.slug.message}</p>}
        <RTE
          label="Content: "
          name="content"
          control={control}
          defaultValue={getValues("content")}
          rules={{ required: "Content is required" }}
        />
        {errors.content && <p>{errors.content.message}</p>}
      </div>
      <div>
        <Input
          label="Featured Image: "
          type="file"
          className=""
          accept="image/png,image/jpg,image/jpeg,image/gif"
          {...register("image", {
            required: post ? false : "Featured image is required",
          })}
        />
        {errors.image && <p>{errors.image.message}</p>}
        {post?.featuredImage && (
          <div>
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
            />
          </div>
        )}
        <Select
          options={["published", "draft"]}
          label="Status"
          className=""
          {...register("status", { required: true })}
        />
        <Button type="submit" name={post ? "Update" : "Submit"} />
      </div>
    </form>
  );
}
