import { Router } from "express";
import { body, param } from "express-validator";
import { authenticate } from "@middlewares/authentication";
import { validationError } from "@middlewares/validate";
import {
  getStoreTheme,
  updateStoreThemeConfig,
  uploadThemeAsset,
} from "@controllers/v1/theme";
import { resizeImage, single } from "@utils/file-service";

const router: Router = Router();

type ThemeSectionInput = {
  id?: unknown;
  type?: unknown;
  settings?: unknown;
};

type ThemePageInput = {
  key?: unknown;
  title?: unknown;
  sections?: unknown;
};

type ThemeConfigInput = {
  pages?: unknown;
};

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (!value || typeof value !== "object") return false;
  return Object.prototype.toString.call(value) === "[object Object]";
};

const validateSections = (sections: ThemeSectionInput[]) => {
  const ids = new Set<string>();

  for (const section of sections) {
    if (!section || typeof section !== "object") {
      return "Each section must be an object";
    }
    if (typeof section.id !== "string" || !section.id.trim()) {
      return "Each section must have a non-empty id";
    }
    if (typeof section.type !== "string" || !section.type.trim()) {
      return "Each section must have a non-empty type";
    }
    if (section.settings !== undefined && !isPlainObject(section.settings)) {
      return "Section settings must be an object";
    }
    const normalizedId = section.id.trim();
    if (ids.has(normalizedId)) {
      return "Section ids must be unique within a page";
    }
    ids.add(normalizedId);
  }

  return null;
};

const validateThemeConfig = (payload: ThemeConfigInput) => {
  if (!payload || !Array.isArray(payload.pages)) {
    return "Theme config must include a pages array";
  }

  for (const page of payload.pages as ThemePageInput[]) {
    if (!page || typeof page !== "object") {
      return "Each page must be an object";
    }
    if (typeof page.key !== "string" || !page.key.trim()) {
      return "Each page must have a non-empty key";
    }
    if (page.title !== undefined && typeof page.title !== "string") {
      return "Page title must be a string";
    }
    if (!Array.isArray(page.sections)) {
      return "Each page must include a sections array";
    }
    const error = validateSections(page.sections as ThemeSectionInput[]);
    if (error) return error;
  }

  return null;
};

router.get(
  "/:storeId",
  authenticate,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  validationError,
  getStoreTheme,
);

router.put(
  "/:storeId",
  authenticate,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  body().custom((value) => {
    const payload = (value?.themeConfig ?? value) as ThemeConfigInput;
    const error = validateThemeConfig(payload);
    if (error) {
      throw new Error(error);
    }
    return true;
  }),
  validationError,
  updateStoreThemeConfig,
);

router.post(
  "/:storeId/asset",
  authenticate,
  single("file"),
  resizeImage,
  param("storeId").isMongoId().withMessage("Invalid store ID"),
  validationError,
  uploadThemeAsset,
);

export default router;
