import type {
  AdminStoryGroup,
  AdminStoryGroupPayload,
  AdminStoryItem,
  AdminStoryItemPayload,
  AdminStoryListResponse,
  AdminStoryResponse,
  AdminStoryDeleteResponse,
  AdminStoriesQuery,
} from "~~/types/story";
import type { MediaMutationResponse, MediaDeleteResponse } from "~~/types/media";

const STORY_GROUPS_PATH = "/admin/story-groups";

const groupPath = (groupId: number) => `${STORY_GROUPS_PATH}/${groupId}`;
const itemsPath = (groupId: number) => `${groupPath(groupId)}/items`;
const itemPath = (groupId: number, itemId: number) =>
  `${itemsPath(groupId)}/${itemId}`;

export const useStoryGroupsRepository = () => {
  const { get, post, put, patch, del, error } = useHttp();

  const list = (query: AdminStoriesQuery) =>
    get<AdminStoryListResponse<AdminStoryGroup>>(STORY_GROUPS_PATH, {
      params: query,
      showLoading: false,
    });

  const show = (groupId: number) =>
    get<AdminStoryResponse<AdminStoryGroup>>(groupPath(groupId), { showLoading: false });

  const create = (payload: AdminStoryGroupPayload) =>
    post<AdminStoryResponse<AdminStoryGroup>>(STORY_GROUPS_PATH, payload);

  const update = (groupId: number, payload: AdminStoryGroupPayload) =>
    put<AdminStoryResponse<AdminStoryGroup>>(groupPath(groupId), payload);

  const patchGroup = (groupId: number, payload: Partial<AdminStoryGroupPayload>) =>
    patch<AdminStoryResponse<AdminStoryGroup>>(groupPath(groupId), payload);

  const destroy = (groupId: number) =>
    del<AdminStoryDeleteResponse>(groupPath(groupId));

  const uploadCover = (groupId: number, file: File) => {
    const body = new FormData();
    body.append("file", file);
    return post<MediaMutationResponse>(`${groupPath(groupId)}/cover`, body);
  };

  const deleteCover = (groupId: number) =>
    del<MediaDeleteResponse>(`${groupPath(groupId)}/cover`);

  const listItems = (groupId: number, query: AdminStoriesQuery) =>
    get<AdminStoryListResponse<AdminStoryItem>>(itemsPath(groupId), {
      params: query,
      showLoading: false,
    });

  const showItem = (groupId: number, itemId: number) =>
    get<AdminStoryResponse<AdminStoryItem>>(itemPath(groupId, itemId), {
      showLoading: false,
    });

  const createItem = (groupId: number, payload: AdminStoryItemPayload) =>
    post<AdminStoryResponse<AdminStoryItem>>(itemsPath(groupId), payload);

  const updateItem = (groupId: number, itemId: number, payload: AdminStoryItemPayload) =>
    put<AdminStoryResponse<AdminStoryItem>>(itemPath(groupId, itemId), payload);

  const patchItem = (groupId: number, itemId: number, payload: Partial<AdminStoryItemPayload>) =>
    patch<AdminStoryResponse<AdminStoryItem>>(itemPath(groupId, itemId), payload);

  const destroyItem = (groupId: number, itemId: number) =>
    del<AdminStoryDeleteResponse>(itemPath(groupId, itemId));

  const uploadItemMedia = (groupId: number, itemId: number, file: File) => {
    const body = new FormData();
    body.append("file", file);
    return post<MediaMutationResponse>(`${itemPath(groupId, itemId)}/media`, body);
  };

  const deleteItemMedia = (groupId: number, itemId: number) =>
    del<MediaDeleteResponse>(`${itemPath(groupId, itemId)}/media`);

  return {
    list, show, create, update, patchGroup, destroy, uploadCover, deleteCover,
    listItems, showItem, createItem, updateItem, patchItem, destroyItem,
    uploadItemMedia, deleteItemMedia, error,
  };
};
