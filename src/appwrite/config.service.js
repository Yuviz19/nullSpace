import conf from "../conf/config.js";
import { Client, TablesDB, Storage, Query, ID } from "appwrite";

export class Service {
  client = new Client();
  tablesDB;
  bucket;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);
    this.tablesDB = new TablesDB(this.client);
    this.bucket = new Storage(this.client);
  }

  async createPost({ title, content, featuredImage, createdBy, slug }) {
    try {
      return await this.tablesDB.createRow({
        databaseId: conf.appwriteDBID,
        tableId: conf.appwriteCollectionID,
        rowId: slug, // acts as row ID
        data: {
          title,
          content,
          featuredImage,
          createdBy,
        },
      });
    } catch (error) {
      console.log("error on post creation: ", error);
      return false;
    }
  }

  async updatePost(slug, { title, content, featuredImage }) {
    try {
      return await this.tablesDB.upsertRow({
        databaseId: conf.appwriteDBID,
        tableId: conf.appwriteCollectionID,
        rowId: slug,
        data: {
          title,
          content,
          featuredImage,
        },
      });
    } catch (error) {
      console.log("error on updating post: ", error);
      return false;
    }
  }

  async deletePost(slug) {
    try {
      await this.tablesDB.deleteRow({
        databaseId: conf.appwriteDBID,
        tableId: conf.appwriteCollectionID,
        rowId: slug,
      });

      return true;
    } catch (error) {
      console.log("error on deleting post: ", error);
      return false;
    }
  }

  async getPost(slug) {
    try {
      return await this.tablesDB.getRow({
        databaseId: conf.appwriteDBID,
        tableId: conf.appwriteCollectionID,
        rowId: slug,
      });
    } catch (error) {
      console.log("error while getting post: ", error);
      return false;
    }
  }

  async listPosts() {
    try {
      return await this.tablesDB.listRows({
        databaseId: conf.appwriteDBID,
        tableId: conf.appwriteCollectionID,
        queries: [Query.orderDesc("updatedAt")],
      });
    } catch (error) {
      console.log("error on listing posts: ", error);
      return false;
    }
  }

  // file manipulation methods

  async uploadFile(file) {
    try {
      return await this.bucket.createFile({
        bucketId: conf.appwriteBucketID,
        fileId: ID.unique(),
        file,
      });
    } catch (error) {
      console.log("error on uploading file", error);
      return false;
    }
  }

  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile({
        bucketId: conf.appwriteBucketID,
        fileId,
      });

      return true;
    } catch (error) {
      console.log("error on deleting file: ", error);
      return false;
    }
  }

  getFilePreview(fileId) {
    try {
      return this.bucket.getFilePreview({
        bucketId: conf.appwriteBucketID,
        fileId,
      });
    } catch (error) {
      console.log("error on getting file: ", error);
      return false;
    }
  }
}

const service = new Service();

export default service;
