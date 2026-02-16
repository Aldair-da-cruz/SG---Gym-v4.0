import { mkdir, readdir, writeFile } from "fs/promises";
import path, { join } from "path";
import { uuidv7 } from "uuidv7";

type FileType = File | null;

async function _createFolderIfNotExistFn({
  folderPath,
}: {
  folderPath: string;
}) {
  try {
    await readdir(folderPath);
  } catch (error) {
    await mkdir(folderPath, { recursive: true });
  }
}

async function _uploadLocally({
  bufferItem,
  itemPath,
}: {
  itemPath: string;
  bufferItem: Buffer;
}): Promise<boolean> {
  try {
    await writeFile(itemPath, bufferItem);
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

async function _uploadRemotely(): Promise<boolean> {
  return false;
}

async function _uploadItemFn({
  file,
  folderPath,
  fileExtension,
  uploadMethod,
}: {
  uploadMethod: "locally" | "remotely" | "both";
  file: FileType;
  folderPath: string;
  fileExtension: string;
}) {
  const newItemName = `${Number(new Date())}_${uuidv7() + fileExtension}`;
  const newFileNameWithExtentionAndPath = join(folderPath, newItemName);
  const bytes = await file!.arrayBuffer();
  const buffer = Buffer.from(bytes);
  let uploadSuccess;

  if (uploadMethod === "locally") {
    uploadSuccess = await _uploadLocally({
      itemPath: newFileNameWithExtentionAndPath,
      bufferItem: buffer,
    });
  }

  if (uploadMethod === "remotely") {
    uploadSuccess = await _uploadRemotely();
  }

  if (uploadMethod === "both") {
    const localStatus = await _uploadLocally({
      itemPath: newFileNameWithExtentionAndPath,
      bufferItem: buffer,
    });
    const remoteStatus = await _uploadRemotely;

    uploadSuccess = localStatus && remoteStatus;
  }

  return {
    itemName: newItemName,
    exetention: fileExtension,
    uploadSuccess: uploadSuccess,
  };
}

export async function _uploadFn({
  dataFile,
  folderName,
  uploadItemName,
  // whatIsBeingUploaded
}: {
  // dataFile?: File | FormData;
  uploadItemName:string
  dataFile:  FormData;
  folderName: string;
  // whatIsBeingUploaded: string;
}) {
  "use server";

  // let file: FileType;
  const file = dataFile.get(uploadItemName) as unknown as File;

  // if (dataFile instanceof FormData) {
    // file = dataFile.get("file") as unknown as File;
  // } else if (dataFile instanceof File) {
    // file = dataFile;
  // } else {
    // console.error("File is not a valid instance of FormData or File");
    // return;
  // }

  const extention = `.${file.type.split("/")[1]}`;

  // if (!file) return;
  if (extention == ".octet-stream") {
    console.error(`Não tem nenhum item na ${uploadItemName}`);
    return;
  }

  const APP_FOLDER_UPLOAD_PATH = join("public", folderName);


   const path = join(process.cwd(), APP_FOLDER_UPLOAD_PATH);
  await _createFolderIfNotExistFn({ folderPath: path });
  const { itemName, uploadSuccess } = await _uploadItemFn({ file: file, folderPath: path, fileExtension: extention, uploadMethod: "locally" });
  return { itemName, uploadSuccess};

}
