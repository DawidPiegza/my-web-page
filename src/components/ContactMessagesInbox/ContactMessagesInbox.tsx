import {
  Alert,
  Box,
  Button,
  List,
  ListItemButton,
  Paper,
  Skeleton,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailReadOutlined'
import MarkEmailUnreadIcon from '@mui/icons-material/MarkEmailUnreadOutlined'
import ReplyIcon from '@mui/icons-material/Reply'
import { enqueueSnackbar } from 'notistack'
import { useContext, useState } from 'react'
import { AppLanguageContext } from '#/contexts/AppLanguageContext'
import { rise } from '#/ui/motion'
import {
  useContactMessages,
  useSetMessageRead,
} from '#/utils/hooks/useContactMessages'

type Filter = 'all' | 'unread'

export function ContactMessagesInbox() {
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'
  const { data: messages, isPending, isError, refetch } = useContactMessages()
  const setRead = useSetMessageRead()
  const [filter, setFilter] = useState<Filter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const formatDate = (date: Date, withTime = false) =>
    new Intl.DateTimeFormat(isPL ? 'pl-PL' : 'en-GB', {
      dateStyle: 'medium',
      ...(withTime && { timeStyle: 'short' }),
    }).format(new Date(date))

  const unreadCount = messages?.filter((m) => !m.readAt).length ?? 0
  const visible =
    filter === 'unread' ? messages?.filter((m) => !m.readAt) : messages
  const selected = messages?.find((m) => m.id === selectedId) ?? null

  const markRead = (id: string, read: boolean) =>
    setRead.mutate(
      { id, read },
      {
        onError: (error) =>
          enqueueSnackbar(error.message, { variant: 'error' }),
      },
    )

  const select = (id: string, alreadyRead: boolean) => {
    setSelectedId(id)
    if (!alreadyRead) markRead(id, true)
  }

  return (
    <Box component="section" sx={{ mt: { xs: 5, md: 7 }, ...rise(160) }}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Typography variant="h5" component="h2" color="textPrimary">
          {isPL ? 'Wiadomości' : 'Messages'}
          {messages && (
            <Typography
              component="span"
              color="textSecondary"
              sx={{ ml: 1.5, fontSize: 'body1.fontSize' }}
            >
              {isPL
                ? `${unreadCount} nieprzeczytanych z ${messages.length}`
                : `${unreadCount} unread of ${messages.length}`}
            </Typography>
          )}
        </Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={filter}
          onChange={(_, value: Filter | null) => value && setFilter(value)}
          aria-label={isPL ? 'Filtr wiadomości' : 'Message filter'}
        >
          <ToggleButton value="all">{isPL ? 'Wszystkie' : 'All'}</ToggleButton>
          <ToggleButton value="unread">
            {isPL ? 'Nieprzeczytane' : 'Unread'}
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {isError ? (
        <Alert
          severity="error"
          sx={{ mt: 3 }}
          action={
            <Button color="inherit" size="small" onClick={() => refetch()}>
              {isPL ? 'Spróbuj ponownie' : 'Try again'}
            </Button>
          }
        >
          {isPL
            ? 'Nie udało się pobrać wiadomości.'
            : 'Could not load messages.'}
        </Alert>
      ) : (
        <Box
          sx={{
            mt: 3,
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
            alignItems: 'start',
          }}
        >
          <Paper
            variant="outlined"
            sx={{ display: { xs: selected ? 'none' : 'block', md: 'block' } }}
          >
            {isPending ? (
              <Box sx={{ p: 2, display: 'grid', gap: 1.5 }}>
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} variant="rounded" height={56} />
                ))}
              </Box>
            ) : visible?.length ? (
              <List
                disablePadding
                aria-label={isPL ? 'Wiadomości' : 'Messages'}
              >
                {visible.map((message, index) => {
                  const unread = !message.readAt
                  return (
                    <ListItemButton
                      key={message.id}
                      selected={message.id === selectedId}
                      onClick={() => select(message.id, !unread)}
                      divider={index < visible.length - 1}
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: '12px 1fr auto',
                        columnGap: 1.5,
                        alignItems: 'center',
                        py: 1.5,
                      }}
                    >
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          bgcolor: unread ? 'primary.main' : 'transparent',
                        }}
                      />
                      <Typography
                        noWrap
                        sx={{ fontWeight: unread ? 700 : 400 }}
                        color="textPrimary"
                      >
                        {unread && (
                          <Box component="span" sx={visuallyHidden}>
                            {isPL ? 'Nieprzeczytana: ' : 'Unread: '}
                          </Box>
                        )}
                        {message.email}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        sx={{ fontVariantNumeric: 'tabular-nums' }}
                      >
                        {formatDate(message.createdAt)}
                      </Typography>
                      <span />
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        noWrap
                        sx={{ gridColumn: '2 / 4' }}
                      >
                        {message.message}
                      </Typography>
                    </ListItemButton>
                  )
                })}
              </List>
            ) : (
              <Typography color="textSecondary" sx={{ p: 3 }}>
                {filter === 'unread'
                  ? isPL
                    ? 'Brak nieprzeczytanych wiadomości.'
                    : 'No unread messages.'
                  : isPL
                    ? 'Nikt jeszcze nie napisał przez formularz kontaktowy.'
                    : 'Nobody has used the contact form yet.'}
              </Typography>
            )}
          </Paper>

          <Paper
            variant="outlined"
            sx={{
              p: { xs: 3, md: 4 },
              display: { xs: selected ? 'block' : 'none', md: 'block' },
              minHeight: { md: 240 },
            }}
          >
            {selected ? (
              <>
                <Button
                  size="small"
                  startIcon={<ArrowBackIcon />}
                  onClick={() => setSelectedId(null)}
                  sx={{ display: { md: 'none' }, mb: 2, ml: -1 }}
                >
                  {isPL ? 'Wróć do listy' : 'Back to list'}
                </Button>
                <Typography
                  variant="h6"
                  component="h3"
                  color="textPrimary"
                  sx={{ overflowWrap: 'anywhere' }}
                >
                  {selected.email}
                </Typography>
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ mt: 0.5, fontVariantNumeric: 'tabular-nums' }}
                >
                  {formatDate(selected.createdAt, true)}
                </Typography>
                <Typography
                  color="textPrimary"
                  sx={{
                    mt: 3,
                    maxWidth: '65ch',
                    whiteSpace: 'pre-wrap',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {selected.message}
                </Typography>
                <Box
                  sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 1.5 }}
                >
                  <Button
                    component="a"
                    href={`mailto:${selected.email}`}
                    variant="contained"
                    disableElevation
                    size="small"
                    endIcon={<ReplyIcon />}
                  >
                    {isPL ? 'Odpowiedz' : 'Reply'}
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    endIcon={
                      selected.readAt ? (
                        <MarkEmailUnreadIcon />
                      ) : (
                        <MarkEmailReadIcon />
                      )
                    }
                    disabled={setRead.isPending}
                    onClick={() => markRead(selected.id, !selected.readAt)}
                  >
                    {selected.readAt
                      ? isPL
                        ? 'Oznacz jako nieprzeczytaną'
                        : 'Mark as unread'
                      : isPL
                        ? 'Oznacz jako przeczytaną'
                        : 'Mark as read'}
                  </Button>
                </Box>
              </>
            ) : (
              <Typography color="textSecondary">
                {isPL
                  ? 'Wybierz wiadomość z listy, aby ją przeczytać.'
                  : 'Select a message from the list to read it.'}
              </Typography>
            )}
          </Paper>
        </Box>
      )}
    </Box>
  )
}

const visuallyHidden = {
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
} as const
