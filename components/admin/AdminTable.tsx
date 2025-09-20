"use client"

import { ReactNode } from 'react'

type Column<T> = {
	key: keyof T
	header: string
	render?: (row: T) => ReactNode
}

export function AdminTable<T extends { id: string }>(
	{ data, columns, onEdit, onDelete }:
	{ data: T[]; columns: Column<T>[]; onEdit: (row: T) => void; onDelete: (row: T) => void }
) {
	return (
		<div className="card overflow-hidden animate-fadeInUp">
			<div className="overflow-x-auto">
				<table className="min-w-full">
					<thead>
						<tr className="bg-gradient-to-r from-brand-orange to-brand-cyan">
							{columns.map(col => (
								<th key={String(col.key)} className="text-left px-6 py-4 font-semibold text-white text-sm uppercase tracking-wider">
									{col.header}
								</th>
							))}
							<th className="px-6 py-4 text-white text-sm uppercase tracking-wider">İşlemler</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-100">
						{data.length === 0 ? (
							<tr>
								<td colSpan={columns.length + 1} className="px-6 py-16">
									<div className="flex flex-col items-center gap-6 max-w-md mx-auto">
										{/* Modern Icon with Gradient Background */}
										<div className="relative">
											<div className="w-20 h-20 bg-gradient-to-br from-brand-orange to-brand-cyan rounded-2xl flex items-center justify-center shadow-lg">
												<svg className="w-10 h-10 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
												</svg>
											</div>
											<div className="absolute -top-1 -right-1 w-6 h-6 bg-brand-blue rounded-full flex items-center justify-center">
												<svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
												</svg>
											</div>
										</div>

										{/* Content */}
										<div className="text-center space-y-3">
											<h3 className="text-xl font-semibold text-brand-blue">
												Henüz İçerik Eklenmemiş
											</h3>
											<p className="text-gray-600 leading-relaxed">
												İlk kaydınızı oluşturmak için yukarıdaki 
												<span className="font-medium text-brand-blue"> "Yeni" </span>
												butonunu kullanabilirsiniz.
											</p>
										</div>

										{/* Decorative Elements */}
										<div className="flex items-center gap-2 opacity-30">
											<div className="w-2 h-2 bg-brand-orange rounded-full animate-pulse"></div>
											<div className="w-1 h-1 bg-brand-cyan rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
											<div className="w-2 h-2 bg-brand-blue rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
										</div>
									</div>
								</td>
							</tr>
						) : (
							data.map((row, index) => (
								<tr key={row.id} className="hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 transition-all duration-200 group">
									{columns.map(col => (
										<td key={String(col.key)} className="px-6 py-4 text-gray-700 group-hover:text-gray-900 transition-colors">
											{col.render ? col.render(row) : String(row[col.key])}
										</td>
									))}
									<td className="px-6 py-4">
										<div className="flex items-center gap-2">
											<button 
												className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-brand-orange to-brand-orangeLight text-brand-blue font-medium text-sm hover:shadow-lg hover:scale-105 transition-all duration-200"
												onClick={() => onEdit(row)}
											>
												<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
												</svg>
												Düzenle
											</button>
											<button 
												className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-medium text-sm hover:shadow-lg hover:scale-105 transition-all duration-200"
												onClick={() => onDelete(row)}
											>
												<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
												</svg>
												Sil
											</button>
										</div>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
		</div>
	)
}


