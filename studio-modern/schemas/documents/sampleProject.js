import { format, parseISO } from "date-fns";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";

export default {
  name: "sampleProject",
  title: "Sample project",
  type: "document",
  fields: [
    orderRankField({ type: "sampleProject" }),
    {
      name: "title",
      title: "Title",
      type: "string"
    },
    {
      name: "mainImage",
      title: "Main image",
      type: "figure"
    },
    {
      name: "categories",
      title: "Categories",
      type: "array",
      of: [{ type: "reference", to: [{ type: "category" }] }]
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "Some frontend will require a slug to be set to be able to show the project",
      options: {
        source: "title",
        maxLength: 96
      }
    },
    {
      name: "publishedAt",
      title: "Published at",
      description: "You can use this field to schedule projects where you show them",
      type: "datetime"
    },
    {
      name: "excerpt",
      title: "Excerpt",
      type: "simplePortableText"
    },
    {
      name: "members",
      title: "Members",
      type: "array",
      of: [{ type: "projectMember" }]
    },
    {
      name: "startedAt",
      title: "Started at",
      type: "datetime"
    },
    {
      name: "endedAt",
      title: "Ended at",
      type: "datetime"
    },
    {
      name: "body",
      title: "Body",
      type: "projectPortableText"
    },
    {
      name: "relatedProjects",
      title: "Related projects",
      type: "array",
      of: [{ type: "reference", to: [{ type: "sampleProject" }] }]
    },
    {
      name: "order",
      type: "number",
      title: "Order",
      hidden: true
    }
  ],
  preview: {
    select: {
      title: "title",
      publishedAt: "publishedAt",
      slug: "slug",
      media: "mainImage"
    },
    prepare({ title = "No title", publishedAt, slug = {}, media }) {
      const dateSegment = publishedAt ? format(parseISO(publishedAt), "yyyy/MM") : null;
      const path = dateSegment && slug?.current ? `/${dateSegment}/${slug.current}/` : null;
      return {
        title,
        media,
        subtitle: path || (publishedAt ? "Missing slug" : "Missing publishing date")
      };
    }
  }
};
