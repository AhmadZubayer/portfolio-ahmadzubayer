import Image from "next/image";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AnimatedButton from "@/components/AnimatedButton";
import ExpandableText from "@/components/ExpandableText";
import ImagePreviews from "@/components/ImagePreviews";
import { type SliderImage } from "@/components/ImageSlider";

type EntryButton = {
  label: string;
  url?: string;
  style?: string;
};

type EntryProps = {
  title: string;
  subtitle?: string;
  subtitleUrl?: string;
  date?: string;
  description?: string | string[];
  location?: string;
  points?: string[];
  images?: SliderImage[];
  tag?: string;
  url?: string;
  linkLabel?: string;
  logo?: string;
  button?: EntryButton;
  onButtonClick?: () => void;
};

export default function Entry({
  title,
  subtitle,
  subtitleUrl,
  date,
  description,
  location,
  points,
  images,
  tag,
  url,
  linkLabel = "View ↗",
  logo,
  button,
  onButtonClick,
}: EntryProps) {
  const logoName = subtitle || title;
  const paragraphs = Array.isArray(description) ? description : description ? [description] : [];

  return (
    <Stack direction="row" spacing={2}>
      {logo !== undefined && (
        <Box className="entry-logo-box">
          {logo ? (
            <Image src={logo} alt={`${logoName} logo`} width={96} height={96} className="entry-logo" />
          ) : (
            <Avatar variant="rounded" className="entry-logo-placeholder avatar">
              {logoName.charAt(0)}
            </Avatar>
          )}
        </Box>
      )}

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Stack direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "space-between", columnGap: 2 }}>
          <Typography variant="subtitle1" className="text-heading" sx={{ fontWeight: 600, lineHeight: 1.4 }}>
            {title}
          </Typography>
          {date && (
            <Typography variant="body2" className="text-muted" sx={{ whiteSpace: { sm: "nowrap" } }}>
              {date}
            </Typography>
          )}
        </Stack>

        {subtitle && (
          <Typography variant="body2" className="text-body" sx={{ mt: 0.25 }}>
            {subtitleUrl ? (
              <Link href={subtitleUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                {subtitle}
              </Link>
            ) : (
              subtitle
            )}
          </Typography>
        )}

        {tag && <Chip label={tag} size="small" className="chip glossy" sx={{ mt: 0.75 }} />}

        {paragraphs.length > 0 && (
          <Box sx={{ mt: 0.75 }}>
            <ExpandableText paragraphs={paragraphs} />
          </Box>
        )}

        {location && (
          <Typography variant="body2" className="text-muted">
            {location}
          </Typography>
        )}

        {images && images.length > 0 && <ImagePreviews images={images} />}

        {points && points.length > 0 && (
          <Box component="ul" className="text-body" sx={{ mt: 0.75, mb: 0, pl: 2.5 }}>
            {points.map((point) => (
              <Typography component="li" variant="body2" key={point} sx={{ mb: 0.25 }}>
                {point}
              </Typography>
            ))}
          </Box>
        )}

        {url && (
          <Button className="btn-4" href={url} target="_blank" rel="noopener noreferrer" sx={{ mt: 0.5 }}>
            {linkLabel}
          </Button>
        )}

        {button && (
          <Box sx={{ mt: 1.25 }}>
            {button.style === "btn-5" ? (
              <AnimatedButton href={button.url} onClick={onButtonClick} className="btn-5-small">
                {button.label}
              </AnimatedButton>
            ) : button.url ? (
              <Button className={button.style || "btn-3"} href={button.url}>
                {button.label}
              </Button>
            ) : (
              <Button className={button.style || "btn-3"} onClick={onButtonClick}>
                {button.label}
              </Button>
            )}
          </Box>
        )}
      </Box>
    </Stack>
  );
}
