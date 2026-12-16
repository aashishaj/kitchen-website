import {sqliteTable,text} from 'drizzle-orm/sqlite-core'
export const reservations=sqliteTable('reservations',{
 id:text().primaryKey(),name:text().notNull(), email:text().notNull(), company:text().notNull(),dish:text().notNull(),tier:text().notNull(),created:text().notNull()
})
