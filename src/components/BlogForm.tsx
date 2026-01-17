import React, { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { X, Plus } from "lucide-react"
import { BlogFormData } from "@/types/blog"

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  coverImage: z.string().url("Please enter a valid URL"),
  content: z.string().min(50, "Content must be at least 50 characters"),
})

interface BlogFormProps {
  onSubmit: (data: BlogFormData) => void
  isSubmitting: boolean
}

const BlogForm: React.FC<BlogFormProps> = ({ onSubmit, isSubmitting }) => {
  const [categories, setCategories] = useState<string[]>(["TECH"])
  const [categoryInput, setCategoryInput] = useState("")

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      coverImage: "",
      content: "",
    },
  })

  const handleAddCategory = () => {
    if (
      categoryInput.trim() &&
      !categories.includes(categoryInput.toUpperCase())
    ) {
      setCategories([...categories, categoryInput.toUpperCase()])
      setCategoryInput("")
    }
  }

  const handleRemoveCategory = (category: string) => {
    setCategories(categories.filter((cat) => cat !== category))
  }

  const handleFormSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit({
      ...values,
      category: categories,
    })
  }

  return (
    <div className=" z-50 flex items-start justify-center overflow-y-auto bg-black/70 backdrop-blur-sm py-10">
      <Card className="w-full max-w-3xl bg-zinc-900 text-zinc-100 border border-zinc-800 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-white">
            Create New Blog Post
          </CardTitle>
          <p className="text-sm text-zinc-400">
            Share insights on finance, accounting, and career growth
          </p>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleFormSubmit)}
              className="space-y-8"
            >
              {/* TITLE */}
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-zinc-200">
                      Title
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter blog title"
                        className="bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-400"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* CATEGORIES */}
              <div className="space-y-3">
                <FormLabel className="text-zinc-200">
                  Categories
                </FormLabel>

                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Badge
                      key={category}
                      className="flex items-center gap-1 bg-zinc-800 text-zinc-200 border border-zinc-700"
                    >
                      {category}
                      <button
                        type="button"
                        onClick={() => handleRemoveCategory(category)}
                        className="hover:text-red-400"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Input
                    placeholder="Add category (e.g., FINANCE)"
                    value={categoryInput}
                    onChange={(e) => setCategoryInput(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" &&
                      (e.preventDefault(), handleAddCategory())
                    }
                    className="bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-400"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleAddCategory}
                    disabled={!categoryInput.trim()}
                    className="border-zinc-700 text-zinc-200 hover:bg-zinc-800"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* DESCRIPTION */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-zinc-200">
                      Description
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Enter blog description"
                        className="min-h-25 bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-400"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* COVER IMAGE */}
              <FormField
                control={form.control}
                name="coverImage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-zinc-200">
                      Cover Image URL
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://example.com/image.jpg"
                        className="bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-400"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* CONTENT */}
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-zinc-200">
                      Content
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Write your blog content here..."
                        className="min-h-55 bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-400"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* SUBMIT */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-black hover:bg-zinc-200"
              >
                {isSubmitting ? "Creating..." : "Create Blog"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}

export default BlogForm
