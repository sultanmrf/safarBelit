<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4">
      <UButton
        icon="i-heroicons-arrow-right"
        color="neutral"
        variant="ghost"
        @click="navigateTo(hotelRoomsListUrl)"
      />
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "ویرایش اتاق" : "ثبت اتاق جدید" }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">
          {{
            isEditing
              ? `ویرایش ${name || "اتاق"} — هتل #${hotelId}`
              : "اطلاعات اتاق و پلن‌های غذایی اولیه را وارد کنید"
          }}
        </p>
      </div>
    </div>

    <UCard>
      <UTabs
        v-if="isEditing && room?.id"
        v-model="activeTab"
        :items="tabs"
        dir="rtl"
        :ui="{
          list: 'min-h-[50px] h-[50px] items-stretch',
          trigger: 'h-full min-h-[42px] px-4',
        }"
      >
        <template #content="{ item }">
          <div class="pt-5">
            <form
              v-if="item.value === 'info'"
              class="space-y-6"
              @submit.prevent="submitRoom"
            >
              <HotelRoomFields
                v-model:name="name"
                v-model:description="description"
                v-model:base-capacity="baseCapacity"
                v-model:extra-capacity="extraCapacity"
                v-model:bed-count="bedCount"
                v-model:sort-order="sortOrder"
                v-model:is-active="isActive"
                :name-error="nameError"
                :description-error="descriptionError"
                :base-capacity-error="baseCapacityError"
                :extra-capacity-error="extraCapacityError"
                :bed-count-error="bedCountError"
                :sort-order-error="sortOrderError"
              />

              <UFormField label="تصویر شاخص اتاق" name="featured_image">
                <ImageUpload
                  v-model="featuredImageUrl"
                  :upload-file="uploadFeaturedFile"
                  :remove-file="removeFeaturedFile"
                />
              </UFormField>

              <div class="flex justify-end gap-3 border-t border-gray-100 pt-4">
                <UButton
                  type="button"
                  color="neutral"
                  variant="outline"
                  @click="navigateTo(hotelRoomsListUrl)"
                >
                  انصراف
                </UButton>
                <UButton
                  type="submit"
                  color="primary"
                  :loading="isSubmitting || isUploadingImage"
                >
                  ذخیره تغییرات
                </UButton>
              </div>
            </form>

            <RoomMealPlansPanel
              v-else-if="item.value === 'meal-plans' && room?.id"
              :hotel-id="hotelId"
              :room-id="room.id"
            />
          </div>
        </template>
      </UTabs>

      <form v-else class="space-y-6" @submit.prevent="submitRoom">
        <HotelRoomFields
          v-model:name="name"
          v-model:description="description"
          v-model:base-capacity="baseCapacity"
          v-model:extra-capacity="extraCapacity"
          v-model:bed-count="bedCount"
          v-model:sort-order="sortOrder"
          v-model:is-active="isActive"
          :name-error="nameError"
          :description-error="descriptionError"
          :base-capacity-error="baseCapacityError"
          :extra-capacity-error="extraCapacityError"
          :bed-count-error="bedCountError"
          :sort-order-error="sortOrderError"
        />

        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-semibold text-gray-900">
              پلن‌های غذایی اولیه
            </h3>
            <UButton
              type="button"
              icon="i-heroicons-plus"
              size="sm"
              variant="soft"
              color="primary"
              :disabled="createMealPlans.length >= 20"
              @click="addMealPlanRow"
            >
              افزودن پلن
            </UButton>
          </div>

          <p class="text-xs text-gray-500">
            حداقل یک پلن غذایی برای ثبت اتاق جدید الزامی است.
          </p>

          <div
            v-for="(plan, index) in createMealPlans"
            :key="index"
            class="grid grid-cols-1 gap-3 rounded-xl border border-gray-200 p-4 sm:grid-cols-12"
          >
            <UFormField
              label="نوع پلن"
              :name="`createMealPlans.${index}.meal_plan_type`"
              class="sm:col-span-5"
              required
            >
              <USelect
                v-model="plan.meal_plan_type"
                :items="mealPlanTypeItems"
                placeholder="انتخاب نوع..."
                class="w-full"
              />
            </UFormField>

            <UFormField
              label="ترتیب"
              :name="`createMealPlans.${index}.sort_order`"
              class="sm:col-span-2"
            >
              <UInput
                v-model.number="plan.sort_order"
                type="number"
                min="0"
                dir="ltr"
                class="w-full"
              />
            </UFormField>

            <UFormField
              label="قیمت پایه"
              :name="`createMealPlans.${index}.base_price`"
              class="sm:col-span-3"
            >
              <UInput
                :model-value="plan.base_price ?? undefined"
                type="number"
                min="0"
                dir="ltr"
                class="w-full"
                @update:model-value="
                  (value: string | number | null | undefined) => {
                    const raw =
                      value === undefined || value === null ? '' : String(value);
                    plan.base_price = raw.trim() === '' ? null : Number(raw);
                  }
                "
              />
            </UFormField>

            <div class="flex items-end gap-2 sm:col-span-2">
              <UCheckbox v-model="plan.is_active" label="فعال" class="mb-2" />
              <UButton
                v-if="createMealPlans.length > 1"
                type="button"
                icon="i-heroicons-trash"
                color="error"
                variant="ghost"
                size="sm"
                aria-label="حذف ردیف"
                @click="removeMealPlanRow(index)"
              />
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-3 border-t border-gray-100 pt-4">
          <UButton
            type="button"
            color="neutral"
            variant="outline"
            @click="navigateTo(hotelRoomsListUrl)"
          >
            انصراف
          </UButton>
          <UButton type="submit" color="primary" :loading="isSubmitting">
            ثبت اتاق
          </UButton>
        </div>
      </form>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import type { TabsItem } from "@nuxt/ui";
import { useField, useForm } from "vee-validate";
import type { AdminRoom } from "~~/types/hotel/admin-room";
import { useHotelRooms } from "~/composables/dashboard/useHotelRooms";
import { useMealPlanTypes } from "~/composables/dashboard/useMealPlanTypes";
import {
  createDefaultAdminHotelRoomForm,
  createDefaultMealPlanDraft,
  mapAdminRoomToFormData,
} from "~/utils/dashboard/adminHotelRoomFormDefaults";
import {
  adminHotelRoomCreateSchema,
  adminHotelRoomUpdateSchema,
  type AdminHotelRoomCreateSchemaValues,
  type AdminHotelRoomUpdateSchemaValues,
} from "~/validation/admin-hotel-room.schema";
import RoomMealPlansPanel from "~/components/dashboard/hotel/room/RoomMealPlansPanel.vue";
import HotelRoomFields from "~/components/dashboard/hotel/room/HotelRoomFields.vue";

const props = defineProps<{
  hotelId: number;
  room?: AdminRoom | null;
}>();

const route = useRoute();
const toast = useToast();

const isEditing = computed(() => !!props.room?.id);
const hotelRoomsListUrl = computed(
  () => `/admin/hotels/${props.hotelId}/edit?tab=rooms`,
);

const activeTab = ref(
  route.query.tab === "meal-plans" ? "meal-plans" : "info",
);
const featuredImageUrl = ref<string | null>(null);
const createMealPlans = ref(
  createDefaultAdminHotelRoomForm().createMealPlans,
);

const tabs: TabsItem[] = [
  { value: "info", label: "اطلاعات اتاق", icon: "i-heroicons-home-modern" },
  {
    value: "meal-plans",
    label: "پلن‌های غذایی",
    icon: "i-heroicons-cake",
  },
];

const {
  createRoom,
  updateRoom,
  mutationError,
  isSubmitting,
  isUploadingImage,
  uploadRoomFeaturedImage,
  removeRoomFeaturedImage,
} = useHotelRooms(() => props.hotelId);

const { optionItems: mealPlanTypeItems } = useMealPlanTypes();

const validationSchema = computed(() =>
  isEditing.value ? adminHotelRoomUpdateSchema : adminHotelRoomCreateSchema,
);

const { handleSubmit, resetForm, setValues } = useForm({
  validationSchema,
  validateOnMount: false,
});

const { value: name, errorMessage: nameError } = useField<string>("name");
const { value: description, errorMessage: descriptionError } =
  useField<string>("description");
const { value: baseCapacity, errorMessage: baseCapacityError } =
  useField<number>("base_capacity");
const { value: extraCapacity, errorMessage: extraCapacityError } =
  useField<number>("extra_capacity");
const { value: bedCount, errorMessage: bedCountError } = useField<
  number | null
>("bed_count");
const { value: sortOrder, errorMessage: sortOrderError } =
  useField<number>("sort_order");
const { value: isActive } = useField<boolean>("is_active");

const initFormFromRoom = (room?: AdminRoom | null) => {
  if (room?.id) {
    const form = mapAdminRoomToFormData(room);
    setValues({
      name: form.name,
      description: form.description,
      base_capacity: form.base_capacity,
      extra_capacity: form.extra_capacity,
      bed_count: form.bed_count,
      is_active: form.is_active,
      sort_order: form.sort_order,
    });
    featuredImageUrl.value = form.featuredImageUrl;
    createMealPlans.value = [];
    return;
  }

  const defaults = createDefaultAdminHotelRoomForm();
  resetForm({ values: defaults });
  featuredImageUrl.value = null;
  createMealPlans.value = [...defaults.createMealPlans];
};

watch(
  () => props.room,
  (room) => initFormFromRoom(room),
  { immediate: true },
);

const addMealPlanRow = () => {
  createMealPlans.value.push(createDefaultMealPlanDraft());
};

const removeMealPlanRow = (index: number) => {
  createMealPlans.value.splice(index, 1);
};

const uploadFeaturedFile = async (file: File): Promise<string | null> => {
  const roomId = props.room?.id;
  if (!roomId) return null;

  const media = await uploadRoomFeaturedImage(roomId, file);
  if (!media) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "بارگذاری تصویر ناموفق بود",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return null;
  }

  toast.add({
    title: "موفقیت",
    description: "تصویر شاخص بارگذاری شد",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
  return media.url;
};

const removeFeaturedFile = async (): Promise<boolean> => {
  const roomId = props.room?.id;
  if (!roomId) return false;

  const ok = await removeRoomFeaturedImage(roomId);
  if (!ok) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "حذف تصویر ناموفق بود",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return false;
  }

  featuredImageUrl.value = null;
  toast.add({
    title: "موفقیت",
    description: "تصویر شاخص حذف شد",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
  return true;
};

const submitRoom = handleSubmit(async (values) => {
  if (!isEditing.value || !props.room?.id) {
    const createValues = values as AdminHotelRoomCreateSchemaValues;
    const plans = createMealPlans.value
      .filter((plan) => plan.meal_plan_type)
      .map((plan) => ({
        meal_plan_type: plan.meal_plan_type,
        base_price: plan.base_price ?? null,
        is_active: plan.is_active ?? true,
        sort_order: plan.sort_order ?? 0,
      }));

    if (plans.length < 1) {
      toast.add({
        title: "خطا",
        description: "حداقل یک پلن غذایی انتخاب کنید",
        color: "error",
        icon: "i-heroicons-x-circle",
      });
      return;
    }

    const result = await createRoom({
      name: createValues.name,
      description: createValues.description || null,
      base_capacity: createValues.base_capacity,
      extra_capacity: createValues.extra_capacity,
      bed_count: createValues.bed_count ?? null,
      is_active: createValues.is_active,
      sort_order: createValues.sort_order,
      meal_plans: plans,
    });

    if (!result) {
      toast.add({
        title: "خطا",
        description: mutationError.value ?? "ثبت اتاق ناموفق بود",
        color: "error",
        icon: "i-heroicons-x-circle",
      });
      return;
    }

    toast.add({
      title: "موفقیت",
      description: "اتاق ثبت شد",
      color: "success",
      icon: "i-heroicons-check-circle",
    });
    await navigateTo(
      `/admin/hotels/${props.hotelId}/rooms/${result.id}/edit`,
    );
    return;
  }

  const updateValues = values as AdminHotelRoomUpdateSchemaValues;
  const result = await updateRoom(props.room.id, {
    name: updateValues.name,
    description: updateValues.description || null,
    base_capacity: updateValues.base_capacity,
    extra_capacity: updateValues.extra_capacity,
    bed_count: updateValues.bed_count ?? null,
    is_active: updateValues.is_active,
    sort_order: updateValues.sort_order,
  });

  if (!result) {
    toast.add({
      title: "خطا",
      description: mutationError.value ?? "ویرایش اتاق ناموفق بود",
      color: "error",
      icon: "i-heroicons-x-circle",
    });
    return;
  }

  toast.add({
    title: "موفقیت",
    description: "اطلاعات اتاق ذخیره شد",
    color: "success",
    icon: "i-heroicons-check-circle",
  });
});
</script>