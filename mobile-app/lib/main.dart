import 'package:flutter/material.dart';

void main() => runApp(const JiomsApp());

class JiomsApp extends StatelessWidget {
  const JiomsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'JIOMS',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        scaffoldBackgroundColor: const Color(0xFFF7F7F5),
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF303236),
          brightness: Brightness.light,
        ),
      ),
      home: const MobileLoginPage(),
    );
  }
}

class MobileLoginPage extends StatefulWidget {
  const MobileLoginPage({super.key});

  @override
  State<MobileLoginPage> createState() => _MobileLoginPageState();
}

class _MobileLoginPageState extends State<MobileLoginPage> {
  bool _obscurePassword = true;
  bool _forgotPassword = false;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  border: Border.all(color: const Color(0xFF303236), width: 2),
                ),
                alignment: Alignment.center,
                child: const Text('J', style: TextStyle(fontWeight: FontWeight.w900, fontSize: 20)),
              ),
              const SizedBox(height: 64),
              Text(
                _forgotPassword ? 'Reset your password' : 'Welcome back',
                style: const TextStyle(fontSize: 30, fontWeight: FontWeight.w800),
              ),
              const SizedBox(height: 8),
              Text(
                _forgotPassword
                    ? 'Enter your email and we will send reset instructions.'
                    : 'Sign in to manage your JIOMS account.',
                style: const TextStyle(color: Color(0xFF777A80)),
              ),
              const SizedBox(height: 28),
              const Text('Email address', style: TextStyle(fontWeight: FontWeight.w700)),
              const SizedBox(height: 8),
              const TextField(
                keyboardType: TextInputType.emailAddress,
                decoration: InputDecoration(
                  hintText: 'seller@jioms.com',
                  border: OutlineInputBorder(),
                  contentPadding: EdgeInsets.symmetric(horizontal: 14),
                ),
              ),
              if (!_forgotPassword) ...[
                const SizedBox(height: 16),
                const Text('Password', style: TextStyle(fontWeight: FontWeight.w700)),
                const SizedBox(height: 8),
                TextField(
                  obscureText: _obscurePassword,
                  decoration: InputDecoration(
                    hintText: 'Enter password',
                    border: const OutlineInputBorder(),
                    contentPadding: const EdgeInsets.symmetric(horizontal: 14),
                    suffixIcon: IconButton(
                      onPressed: () => setState(() => _obscurePassword = !_obscurePassword),
                      icon: Icon(_obscurePassword ? Icons.visibility_off_outlined : Icons.visibility_outlined),
                    ),
                  ),
                ),
              ],
              const SizedBox(height: 12),
              Align(
                alignment: Alignment.centerRight,
                child: TextButton(
                  onPressed: () => setState(() => _forgotPassword = !_forgotPassword),
                  child: Text(_forgotPassword ? 'Back to login' : 'Forgot password?'),
                ),
              ),
              const SizedBox(height: 12),
              SizedBox(
                width: double.infinity,
                height: 50,
                child: FilledButton(
                  onPressed: () {
                    if (_forgotPassword) {
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('Password reset instructions sent')),
                      );
                      setState(() => _forgotPassword = false);
                    } else {
                      Navigator.of(context).pushReplacement(
                        MaterialPageRoute(builder: (_) => const SellerHome()),
                      );
                    }
                  },
                  child: Text(_forgotPassword ? 'Send reset link' : 'Sign in'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class SellerHome extends StatefulWidget {
  const SellerHome({super.key});

  @override
  State<SellerHome> createState() => _SellerHomeState();
}

class _SellerHomeState extends State<SellerHome> {
  int _tab = 0;

  @override
  Widget build(BuildContext context) {
    final pages = [
      const _DashboardPage(),
      const _OrdersPage(),
      const _InventoryPage(),
      const _ProfilePage(),
    ];

    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.white,
        surfaceTintColor: Colors.transparent,
        title: Row(
          children: [
            Container(
              width: 34,
              height: 34,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(color: const Color(0xFF303236), width: 2),
              ),
              alignment: Alignment.center,
              child: const Text('J', style: TextStyle(fontWeight: FontWeight.w900)),
            ),
            const SizedBox(width: 10),
            const Text('JIOMS', style: TextStyle(fontWeight: FontWeight.w800, letterSpacing: 1.5)),
          ],
        ),
        actions: [
          IconButton(onPressed: () {}, icon: const Icon(Icons.notifications_none)),
          Padding(
            padding: const EdgeInsets.only(right: 12),
            child: CircleAvatar(
              radius: 16,
              backgroundColor: const Color(0xFFE1E1DD),
              child: Text('MS', style: Theme.of(context).textTheme.labelSmall),
            ),
          ),
        ],
      ),
      body: IndexedStack(index: _tab, children: pages),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _tab,
        onDestinationSelected: (index) => setState(() => _tab = index),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.dashboard_outlined), selectedIcon: Icon(Icons.dashboard), label: 'Home'),
          NavigationDestination(icon: Icon(Icons.receipt_long_outlined), selectedIcon: Icon(Icons.receipt_long), label: 'Orders'),
          NavigationDestination(icon: Icon(Icons.inventory_2_outlined), selectedIcon: Icon(Icons.inventory_2), label: 'Inventory'),
          NavigationDestination(icon: Icon(Icons.person_outline), selectedIcon: Icon(Icons.person), label: 'Profile'),
        ],
      ),
    );
  }
}

class _DashboardPage extends StatelessWidget {
  const _DashboardPage();

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        const Text('Good morning,', style: TextStyle(color: Color(0xFF777A80))),
        const SizedBox(height: 4),
        const Text('Maria Santos', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
        const SizedBox(height: 18),
        Row(
          children: [
            Expanded(child: _StatCard(label: "Today's Sales", value: '₱84,250', change: '+12.5%')),
            const SizedBox(width: 10),
            Expanded(child: _StatCard(label: 'Orders', value: '126', change: '+8.2%')),
          ],
        ),
        const SizedBox(height: 14),
        const _SectionTitle(title: 'Quick Actions'),
        const SizedBox(height: 10),
        Row(
          children: [
            Expanded(child: _ActionCard(
              icon: Icons.add_shopping_cart,
              title: 'New Order',
              onTap: () => _showCreateOrder(context),
            )),
            const SizedBox(width: 10),
            Expanded(child: _ActionCard(
              icon: Icons.inventory_outlined,
              title: 'Check Stock',
              onTap: () => _showStockSummary(context),
            )),
          ],
        ),
        const SizedBox(height: 20),
        const _SectionTitle(title: 'Recent Orders'),
        const SizedBox(height: 8),
        const _OrderCard(id: '#1048', customer: 'Juan Dela Cruz', total: '₱12,500', status: 'Completed'),
        const _OrderCard(id: '#1047', customer: 'Ana Reyes', total: '₱6,280', status: 'Completed'),
        const _OrderCard(id: '#1046', customer: 'Mark Lopez', total: '₱18,940', status: 'Processing'),
      ],
    );
  }
}

class _OrdersPage extends StatelessWidget {
  const _OrdersPage();

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: const [
        Text('Orders', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
        SizedBox(height: 14),
        _OrderCard(id: '#1048', customer: 'Juan Dela Cruz', total: '₱12,500', status: 'Completed'),
        _OrderCard(id: '#1047', customer: 'Ana Reyes', total: '₱6,280', status: 'Completed'),
        _OrderCard(id: '#1046', customer: 'Mark Lopez', total: '₱18,940', status: 'Processing'),
      ],
    );
  }
}

class _InventoryPage extends StatelessWidget {
  const _InventoryPage();

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: const [
        Text('Inventory', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
        SizedBox(height: 14),
        _InventoryCard(name: 'Premium Rice', sku: 'SKU-001', stock: '284', status: 'In Stock'),
        _InventoryCard(name: 'Cooking Oil', sku: 'SKU-002', stock: '42', status: 'Low Stock'),
        _InventoryCard(name: 'Brown Sugar', sku: 'SKU-003', stock: '156', status: 'In Stock'),
      ],
    );
  }
}

class _ProfilePage extends StatelessWidget {
  const _ProfilePage();

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        const Text('Profile', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
        const SizedBox(height: 18),
        const CircleAvatar(radius: 38, backgroundColor: Color(0xFFE1E1DD), child: Text('MS', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800))),
        const SizedBox(height: 10),
        const Center(child: Text('Maria Santos', style: TextStyle(fontWeight: FontWeight.w800))),
        const Center(child: Text('Seller · Main Branch', style: TextStyle(color: Color(0xFF777A80)))),
        const SizedBox(height: 24),
        _ProfileRow(icon: Icons.person_outline, label: 'Edit Profile'),
        _ProfileRow(icon: Icons.lock_outline, label: 'Change Password'),
        _ProfileRow(icon: Icons.help_outline, label: 'Help & Support'),
        _ProfileRow(
          icon: Icons.logout,
          label: 'Logout',
          onTap: () {
            Navigator.of(context).pushAndRemoveUntil(
              MaterialPageRoute(builder: (_) => const MobileLoginPage()),
              (route) => false,
            );
          },
        ),
      ],
    );
  }
}

class _StatCard extends StatelessWidget {
  final String label, value, change;
  const _StatCard({required this.label, required this.value, required this.change});

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 116,
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(9), border: Border.all(color: const Color(0xFFDEDEDE))),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
        Text(label, style: const TextStyle(color: Color(0xFF777A80), fontSize: 12)),
        Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800)),
        Text(change, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w800)),
      ]),
    );
  }
}

class _SectionTitle extends StatelessWidget {
  final String title;
  const _SectionTitle({required this.title});

  @override
  Widget build(BuildContext context) => Text(title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800));
}

void _showCreateOrder(BuildContext context) {
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    builder: (sheetContext) => Padding(
      padding: EdgeInsets.fromLTRB(20, 20, 20, MediaQuery.viewInsetsOf(sheetContext).bottom + 20),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('Create new order', style: TextStyle(fontSize: 20, fontWeight: FontWeight.w800)),
          const SizedBox(height: 16),
          const TextField(decoration: InputDecoration(labelText: 'Customer name', border: OutlineInputBorder())),
          const SizedBox(height: 12),
          DropdownMenu<String>(
            width: double.infinity,
            label: const Text('Product'),
            dropdownMenuEntries: const [
              DropdownMenuEntry(value: 'rice', label: 'Premium Rice'),
              DropdownMenuEntry(value: 'oil', label: 'Cooking Oil'),
              DropdownMenuEntry(value: 'sugar', label: 'Brown Sugar'),
            ],
          ),
          const SizedBox(height: 12),
          const TextField(keyboardType: TextInputType.number, decoration: InputDecoration(labelText: 'Quantity', border: OutlineInputBorder())),
          const SizedBox(height: 16),
          SizedBox(
            width: double.infinity,
            height: 48,
            child: FilledButton(
              onPressed: () {
                Navigator.pop(sheetContext);
                ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Order created successfully')));
              },
              child: const Text('Create order'),
            ),
          ),
        ],
      ),
    ),
  );
}

void _showStockSummary(BuildContext context) {
  showModalBottomSheet<void>(
    context: context,
    builder: (sheetContext) => const Padding(
      padding: EdgeInsets.all(20),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Inventory summary', style: TextStyle(fontSize: 20, fontWeight: FontWeight.w800)),
          SizedBox(height: 16),
          ListTile(contentPadding: EdgeInsets.zero, title: Text('Premium Rice'), trailing: Text('284 units')),
          ListTile(contentPadding: EdgeInsets.zero, title: Text('Cooking Oil'), trailing: Text('42 units')),
          ListTile(contentPadding: EdgeInsets.zero, title: Text('Brown Sugar'), trailing: Text('156 units')),
        ],
      ),
    ),
  );
}

class _ActionCard extends StatelessWidget {
  final IconData icon;
  final String title;
  final VoidCallback onTap;
  const _ActionCard({required this.icon, required this.title, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(9),
      child: Container(
        height: 92,
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(9), border: Border.all(color: const Color(0xFFDEDEDE))),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
          Icon(icon),
          Text(title, style: const TextStyle(fontWeight: FontWeight.w800)),
        ]),
      ),
    );
  }
}

class _OrderCard extends StatelessWidget {
  final String id, customer, total, status;
  const _OrderCard({required this.id, required this.customer, required this.total, required this.status});

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(9), border: Border.all(color: const Color(0xFFDEDEDE))),
      child: Row(children: [
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(id, style: const TextStyle(fontWeight: FontWeight.w800)), Text(customer, style: const TextStyle(color: Color(0xFF777A80), fontSize: 12))])),
        Column(crossAxisAlignment: CrossAxisAlignment.end, children: [Text(total, style: const TextStyle(fontWeight: FontWeight.w800)), Text(status, style: const TextStyle(color: Color(0xFF777A80), fontSize: 11))]),
      ]),
    );
  }
}

class _InventoryCard extends StatelessWidget {
  final String name, sku, stock, status;
  const _InventoryCard({required this.name, required this.sku, required this.stock, required this.status});

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(9), border: Border.all(color: const Color(0xFFDEDEDE))),
      child: Row(children: [
        Container(width: 42, height: 42, decoration: BoxDecoration(color: const Color(0xFFF0F0EE), borderRadius: BorderRadius.circular(7)), child: const Icon(Icons.inventory_2_outlined)),
        const SizedBox(width: 12),
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(name, style: const TextStyle(fontWeight: FontWeight.w800)), Text(sku, style: const TextStyle(color: Color(0xFF777A80), fontSize: 12))])),
        Column(crossAxisAlignment: CrossAxisAlignment.end, children: [Text('$stock units', style: const TextStyle(fontWeight: FontWeight.w800)), Text(status, style: const TextStyle(color: Color(0xFF777A80), fontSize: 11))]),
      ]),
    );
  }
}

class _ProfileRow extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback? onTap;
  const _ProfileRow({required this.icon, required this.label, this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(9),
      child: Container(
        margin: const EdgeInsets.only(bottom: 8),
        height: 54,
        padding: const EdgeInsets.symmetric(horizontal: 14),
        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(9), border: Border.all(color: const Color(0xFFDEDEDE))),
        child: Row(children: [Icon(icon, size: 20), const SizedBox(width: 12), Expanded(child: Text(label, style: const TextStyle(fontWeight: FontWeight.w700))), const Icon(Icons.chevron_right, size: 20)]),
      ),
    );
  }
}
