<script setup lang="ts">
import { EditorContent, useEditor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'

import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import TextAlign from '@tiptap/extension-text-align'
import Color from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'
import Underline from '@tiptap/extension-underline'
import { TextStyle, FontSize } from '@tiptap/extension-text-style'


const model = defineModel<string>({
  default: '',
})

const editor = useEditor({
  extensions: [
    StarterKit,

    // Underline
    Underline,

    // Link
    Link.configure({
      openOnClick: false,
      autolink: true,
      defaultProtocol: 'https',
    }),

    // Image
    Image.configure({
      inline: false,
      allowBase64: false,
    }),

    // Text Align
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),

    // TextStyle (base mark for Color & FontSize)
    TextStyle,

    // Text Color
    Color,

    // Highlight
    Highlight.configure({
      multicolor: true,
    }),

    // Font Size
    FontSize,
  ],

  content: model.value,

  onUpdate({ editor }) {
    model.value = editor.getHTML()
  },

})
</script>

<template>
  <ClientOnly>
    <div class="overflow-hidden rounded-lg border border-gray-200">

      <DashboardEditorBlogEditorToolbar :editor="editor" />

      <EditorContent :editor="editor" class="blog-editor-content" />

    </div>
  </ClientOnly>
</template>

<style>
.blog-editor-content .tiptap {
  min-height: 300px;
  padding: 20px;
  outline: none;
}

/* Paragraph */
.blog-editor-content .tiptap p {
  margin-bottom: 1rem;
}

/* Headings */
.blog-editor-content .tiptap h1 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.blog-editor-content .tiptap h2 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.blog-editor-content .tiptap h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

/* Lists */
.blog-editor-content .tiptap ul {
  list-style: disc;
  padding-right: 1.5rem;
  margin-bottom: 1rem;
}

.blog-editor-content .tiptap ol {
  list-style: decimal;
  padding-right: 1.5rem;
  margin-bottom: 1rem;
}

/* Blockquote */
.blog-editor-content .tiptap blockquote {
  border-right: 3px solid #d1d5db;
  padding-right: 1rem;
  color: #6b7280;
  margin: 1rem 0;
}

/* Code */
.blog-editor-content .tiptap code {
  background: #f3f4f6;
  border-radius: 4px;
  padding: 2px 5px;
  font-size: 0.875rem;
}

.blog-editor-content .tiptap pre {
  background: #1f2937;
  color: #fff;
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  overflow-x: auto;
}

.blog-editor-content .tiptap pre code {
  background: transparent;
  padding: 0;
  color: inherit;
}

/* Link */
.blog-editor-content .tiptap a {
  color: #2563eb;
  text-decoration: underline;
  cursor: pointer;
}

/* Image */
.blog-editor-content .tiptap img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 1rem 0;
}

/* Horizontal Rule */
.blog-editor-content .tiptap hr {
  border: none;
  border-top: 1px solid #e5e7eb;
  margin: 2rem 0;
}

/* Highlight */
.blog-editor-content .tiptap mark {
  background-color: #fef08a;
  padding: 2px 4px;
  border-radius: 2px;
}

/* RTL */
.blog-editor-content .tiptap {
  direction: rtl;
  text-align: right;
}
</style>