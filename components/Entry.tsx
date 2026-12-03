import Image from "next/image";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

type EntryButton = {
  label: string;
  url?: string;
  style?: string;
};

type EntryProps = {
  title: string;
  subtitle?: string;
  date?: string;
  description?: string;
  points?: string[];
  tag?: string;
  url?: string;
  linkLabel?: string;
  logo?: string;
  button?: EntryButton;
};

export default function Entry({
  title,
  subtitle,
  date,
  description,
  points,
  tag,
  url,
  linkLabel = "View ↗",
  logo,
  button,
}: EntryProps) {
  const logoName = subtitle || title;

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
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ justifyContent: "space-between" }}>
          <Typography variant="subtitle1" className="text-heading" sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
          {date && (
            <Typography variant="body2" className="text-muted" sx={{ whiteSpace: "nowrap" }}>
              {date}
            </Typography>
          )}
        </Stack>

        {subtitle && (
          <Typography variant="body2" className="text-body" sx={{ mt: 0.5 }}>
            {subtitle}
          </Typography>
        )}

        {tag && <Chip label={tag} size="small" className="chip" sx={{ mt: 1 }} />}

        {description && (
          <Typography variant="body2" className="text-muted" sx={{ mt: 1 }}>
            {description}
          </Typography>
        )}

        {points && points.length > 0 && (
          <Box component="ul" className="text-body" sx={{ mt: 1, mb: 0, pl: 2.5 }}>
            {points.map((point) => (
              <Typography component="li" variant="body2" key={point} sx={{ mb: 0.5 }}>
                {point}
              </Typography>
            ))}
          </Box>
        )}

        {url && (
          <Button className="btn-4" href={url} target="_blank" rel="noopener noreferrer" sx={{ mt: 1 }}>
            {linkLabel}
          </Button>
        )}

        {button && (
          <Box sx={{ mt: 1 }}>
            {button.url ? (
              <Button className={button.style || "btn-3"} href={button.url}>
                {button.label}
              </Button>
            ) : (
              <Button className={button.style || "btn-3"}>{button.label}</Button>
            )}
          </Box>
        )}
      </Box>
    </Stack>
  );
}
