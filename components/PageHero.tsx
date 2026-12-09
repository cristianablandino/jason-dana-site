import Link from "next/link";
import BookButton from "@/components/BookButton";
import { images } from "@/lib/images";

type Props = {
  title: string;
  text: string;
  primary?: { label: string; href?: string };
  secondary?: { label: string; href: string };
  image?: string;
  imagePosition?: string;
};

export default function PageHero({
  title,
  text,
  primary = { label: "Schedule free consultation" },
  secondary = { label: "My Approach", href: "/my-approach" },
  image = images.office,
  imagePosition,
}: Props) {
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        <div className="page-hero-copy">
          <h1 className="serif">{title}</h1>
          <p>{text}</p>
          <div className="btn-row">
            <BookButton>{primary.label}</BookButton>
            <Link href={secondary.href} className="btn btn-secondary">{secondary.label}</Link>
          </div>
        </div>
        <img
          className="page-hero-photo"
          src={image}
          alt="A calm therapy office with two armchairs and plants"
          style={{ objectPosition: imagePosition }}
        />
      </div>
    </section>
  );
}
