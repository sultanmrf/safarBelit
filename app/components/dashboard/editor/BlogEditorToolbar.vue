<script setup lang="ts">
import type { Editor } from '@tiptap/vue-3'

const props = defineProps<{
  editor: Editor | undefined
}>()

const editor = computed(() => props.editor)

const FONT_SIZE_OPTIONS = Array.from({ length: 27 }, (_, i) => i + 10)

const fontSizeItems = FONT_SIZE_OPTIONS.map(size => ({
  label: `${size}`,
  value: `${size}px`,
}))

const currentFontSize = computed(
  () => editor.value?.getAttributes('textStyle').fontSize as string | undefined
)

const setFontSize = (value: string) => {
  run(editor => {
    if (value) {
      editor.chain().focus().setFontSize(value).run()
    } else {
      editor.chain().focus().unsetFontSize().run()
    }
  })
}

const run = (callback: (editor: Editor) => void) => {
  if (!editor.value) return

  callback(editor.value)
}

const setLink = () => {
  if (!editor.value) return

  const previousUrl = editor.value.getAttributes('link').href

  const url = window.prompt(
    'آدرس لینک را وارد کنید',
    previousUrl || 'https://'
  )

  if (url === null) return

  if (url === '') {
    editor.value
      .chain()
      .focus()
      .unsetLink()
      .run()

    return
  }

  editor.value
    .chain()
    .focus()
    .extendMarkRange('link')
    .setLink({
      href: url,
    })
    .run()
}

const addImage = () => {
  if (!editor.value) return

  const url = window.prompt(
    'آدرس تصویر را وارد کنید'
  )

  if (!url) return

  editor.value
    .chain()
    .focus()
    .setImage({
      src: url,
    })
    .run()
}

/**
 * Text Color
 */
const setTextColor = (
  event: Event
) => {
  const target = event.target as HTMLInputElement

  if (!target.value) return

  editor.value
    ?.chain()
    .focus()
    .setColor(target.value)
    .run()
}

/**
 * Highlight
 */
const setHighlight = (
  event: Event
) => {
  const target = event.target as HTMLInputElement

  if (!target.value) return

  editor.value
    ?.chain()
    .focus()
    .toggleHighlight({
      color: target.value,
    })
    .run()
}
</script>

<template>
  <div
    v-if="editor"
    class="flex flex-wrap items-center gap-1 border-b border-gray-200 p-2"
  >
    <!-- ========================= -->
    <!-- Font Size -->
    <!-- ========================= -->

    <USelect
      :model-value="currentFontSize ?? ''"
      :items="fontSizeItems"
      placeholder="سایز فونت"
      class="w-24"
      size="sm"
      @update:model-value="setFontSize"
    />

    <!-- Divider -->
    <div class="mx-1 h-6 w-px bg-gray-200" />

    <!-- ========================= -->
    <!-- Text -->
    <!-- ========================= -->

    <UButton
      icon="i-lucide-bold"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100': editor.isActive('bold'),
      }"
      @click="
        run(editor =>
          editor.chain().focus().toggleBold().run()
        )
      "
    />

    <UButton
      icon="i-lucide-italic"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100': editor.isActive('italic'),
      }"
      @click="
        run(editor =>
          editor.chain().focus().toggleItalic().run()
        )
      "
    />

    <UButton
      icon="i-lucide-underline"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100': editor.isActive('underline'),
      }"
      @click="
        run(editor =>
          editor.chain().focus().toggleUnderline().run()
        )
      "
    />

    <!-- Divider -->
    <div class="mx-1 h-6 w-px bg-gray-200" />

    <!-- ========================= -->
    <!-- Headings -->
    <!-- ========================= -->

    <UButton
      label="H1"
      color="neutral"
      variant="ghost"
      :class="{
        'bg-gray-100': editor.isActive('heading', {
          level: 1,
        }),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .toggleHeading({ level: 1 })
            .run()
        )
      "
    />

    <UButton
      label="H2"
      color="neutral"
      variant="ghost"
      :class="{
        'bg-gray-100': editor.isActive('heading', {
          level: 2,
        }),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .toggleHeading({ level: 2 })
            .run()
        )
      "
    />

    <UButton
      label="H3"
      color="neutral"
      variant="ghost"
      :class="{
        'bg-gray-100': editor.isActive('heading', {
          level: 3,
        }),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .toggleHeading({ level: 3 })
            .run()
        )
      "
    />

    <!-- Divider -->
    <div class="mx-1 h-6 w-px bg-gray-200" />

    <!-- ========================= -->
    <!-- Lists -->
    <!-- ========================= -->

    <UButton
      icon="i-lucide-list"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100': editor.isActive('bulletList'),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .toggleBulletList()
            .run()
        )
      "
    />

    <UButton
      icon="i-lucide-list-ordered"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100': editor.isActive('orderedList'),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .toggleOrderedList()
            .run()
        )
      "
    />

    <!-- Divider -->
    <div class="mx-1 h-6 w-px bg-gray-200" />

    <!-- ========================= -->
    <!-- Link -->
    <!-- ========================= -->

    <UButton
      icon="i-lucide-link"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100': editor.isActive('link'),
      }"
      @click="setLink"
    />

    <UButton
      icon="i-lucide-unlink"
      color="neutral"
      variant="ghost"
      square
      :disabled="!editor.isActive('link')"
      @click="
        run(editor =>
          editor.chain().focus().unsetLink().run()
        )
      "
    />

    <!-- ========================= -->
    <!-- Image -->
    <!-- ========================= -->

    <UButton
      icon="i-lucide-image"
      color="neutral"
      variant="ghost"
      square
      @click="addImage"
    />

    <!-- Divider -->
    <div class="mx-1 h-6 w-px bg-gray-200" />

    <!-- ========================= -->
    <!-- Alignment -->
    <!-- ========================= -->

    <UButton
      icon="i-lucide-align-right"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100':
          editor.isActive({
            textAlign: 'right',
          }),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .setTextAlign('right')
            .run()
        )
      "
    />

    <UButton
      icon="i-lucide-align-center"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100':
          editor.isActive({
            textAlign: 'center',
          }),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .setTextAlign('center')
            .run()
        )
      "
    />

    <UButton
      icon="i-lucide-align-left"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100':
          editor.isActive({
            textAlign: 'left',
          }),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .setTextAlign('left')
            .run()
        )
      "
    />

    <UButton
      icon="i-lucide-align-justify"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100':
          editor.isActive({
            textAlign: 'justify',
          }),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .setTextAlign('justify')
            .run()
        )
      "
    />

    <!-- Divider -->
    <div class="mx-1 h-6 w-px bg-gray-200" />

    <!-- ========================= -->
    <!-- Quote -->
    <!-- ========================= -->

    <UButton
      icon="i-lucide-quote"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100': editor.isActive('blockquote'),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .toggleBlockquote()
            .run()
        )
      "
    />

    <!-- ========================= -->
    <!-- Code -->
    <!-- ========================= -->

    <UButton
      icon="i-lucide-code"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100': editor.isActive('code'),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .toggleCode()
            .run()
        )
      "
    />

    <UButton
      icon="i-lucide-square-code"
      color="neutral"
      variant="ghost"
      square
      :class="{
        'bg-gray-100': editor.isActive('codeBlock'),
      }"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .toggleCodeBlock()
            .run()
        )
      "
    />

    <!-- ========================= -->
    <!-- Horizontal Rule -->
    <!-- ========================= -->

    <UButton
      icon="i-lucide-minus"
      color="neutral"
      variant="ghost"
      square
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .setHorizontalRule()
            .run()
        )
      "
    />

    <!-- Divider -->
    <div class="mx-1 h-6 w-px bg-gray-200" />

    <!-- ========================= -->
    <!-- Color -->
    <!-- ========================= -->

    <label
      class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md hover:bg-gray-100"
      title="Text Color"
    >
      <UIcon
        name="i-lucide-palette"
        class="size-5"
      />

      <input
        type="color"
        class="absolute size-0 opacity-0"
        value="#000000"
        @input="setTextColor"
      >
    </label>

    <!-- Highlight -->

    <label
      class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md hover:bg-gray-100"
      title="Highlight"
    >
      <UIcon
        name="i-lucide-highlighter"
        class="size-5"
      />

      <input
        type="color"
        class="absolute size-0 opacity-0"
        value="#ffff00"
        @input="setHighlight"
      >
    </label>

    <!-- ========================= -->
    <!-- Clear Formatting -->
    <!-- ========================= -->

    <UButton
      icon="i-lucide-eraser"
      color="neutral"
      variant="ghost"
      square
      title="Clear formatting"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .clearNodes()
            .unsetAllMarks()
            .run()
        )
      "
    />

    <!-- Divider -->
    <div class="mx-1 h-6 w-px bg-gray-200" />

    <!-- ========================= -->
    <!-- Undo / Redo -->
    <!-- ========================= -->

    <UButton
      icon="i-lucide-undo-2"
      color="neutral"
      variant="ghost"
      square
      :disabled="!editor.can().undo()"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .undo()
            .run()
        )
      "
    />

    <UButton
      icon="i-lucide-redo-2"
      color="neutral"
      variant="ghost"
      square
      :disabled="!editor.can().redo()"
      @click="
        run(editor =>
          editor
            .chain()
            .focus()
            .redo()
            .run()
        )
      "
    />
  </div>
</template>