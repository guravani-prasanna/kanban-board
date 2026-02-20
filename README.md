# My Kanban Board

## Architecture

- Zustand for state management
- Optimistic updates with rollback
- Service abstraction for API layer
- Separation of concerns (store, services, UI)

## Optimistic Updates

All CRUD operations:

1. Update UI immediately
2. Call API
3. Rollback on failure

## Accessibility

- ARIA roles
- Keyboard accessible buttons
- Live regions for loading

## Testing

- Unit test for state store
- Integration test for UI
